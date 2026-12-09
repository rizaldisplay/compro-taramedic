<?php

namespace App\Services;

use App\Models\AiDocument;
use Illuminate\Support\Facades\Log;
use Symfony\Component\Process\Process;

class PdfRagService
{
    public function extractTextFromFile(string $absolutePath): string
    {
        if (! is_file($absolutePath)) {
            return '';
        }

        if (class_exists(\Smalot\PdfParser\Parser::class)) {
            try {
                $parser = new \Smalot\PdfParser\Parser();
                $pdf = $parser->parseFile($absolutePath);

                return $this->normalizeText($pdf->getText());
            } catch (\Throwable) {
                // Fall back to pdftotext below
            }
        }

        try {
            $process = new Process(['pdftotext', '-enc', 'UTF-8', $absolutePath, '-']);
            $process->setTimeout(30);
            $process->run();

            if ($process->isSuccessful()) {
                return $this->normalizeText($process->getOutput());
            }
        } catch (\Throwable) {
            // Ignore process failure
        }

        Log::warning('PDF text extraction returned no text', [
            'file' => basename($absolutePath),
            'smalot_installed' => class_exists(\Smalot\PdfParser\Parser::class),
        ]);

        return '';
    }

    /**
     * Cari potongan dokumen yang relevan dengan pertanyaan.
     *
     * $history berisi pertanyaan pengguna sebelumnya: kata kuncinya ikut dihitung
     * dengan bobot lebih kecil, supaya pertanyaan lanjutan ("berapa harganya?")
     * tetap menemukan dokumen topik yang sedang dibahas.
     *
     * @return array{context: string, sources: list<string>}
     */
    public function retrieveRelevantContext(string $query, int $maxChars = 7500, string $history = ''): array
    {
        $tokens = $this->tokenize($query);
        $historyTokens = array_values(array_diff($this->tokenize($history), $tokens));

        if (empty($tokens) && empty($historyTokens)) {
            return ['context' => '', 'sources' => []];
        }

        $documents = AiDocument::query()
            ->where('is_active', true)
            ->whereNotNull('extracted_text')
            ->where('extracted_text', '!=', '')
            ->get();

        if ($documents->isEmpty()) {
            return ['context' => '', 'sources' => []];
        }

        $scoredChunks = [];

        foreach ($documents as $doc) {
            $chunks = $this->chunkText((string) $doc->extracted_text, 900, 150);
            foreach ($chunks as $index => $chunk) {
                $haystack = mb_strtolower($chunk);
                $score = $this->scoreChunk($haystack, $tokens, 2)
                    + $this->scoreChunk($haystack, $historyTokens, 1);

                // Potongan tanpa satu pun kata kunci yang cocok tidak relevan:
                // jangan dikirim ke AI.
                if ($score <= 0) {
                    continue;
                }

                $scoredChunks[] = [
                    'title' => $doc->title,
                    'index' => $index,
                    'text' => $chunk,
                    'score' => $score,
                ];
            }
        }

        usort($scoredChunks, function (array $a, array $b) {
            if ($b['score'] !== $a['score']) {
                return $b['score'] <=> $a['score'];
            }

            return $a['index'] <=> $b['index'];
        });

        $selected = [];
        $sources = [];
        $totalLength = 0;

        foreach ($scoredChunks as $item) {
            $block = "[Dokumen: {$item['title']}]\n{$item['text']}";
            $len = mb_strlen($block);

            if ($totalLength > 0 && ($totalLength + $len) > $maxChars) {
                break;
            }

            $selected[] = $block;
            $sources[$item['title']] = true;
            $totalLength += $len + 4;
        }

        return [
            'context' => implode("\n\n---\n\n", $selected),
            'sources' => array_keys($sources),
        ];
    }

    private function normalizeText(string $text): string
    {
        $text = str_replace(["\r\n", "\r"], "\n", $text);
        $text = preg_replace('/[ \t]+/', ' ', $text) ?? $text;
        $text = preg_replace('/\n{3,}/', "\n\n", $text) ?? $text;

        return trim($text);
    }

    /**
     * @return list<string>
     */
    private function chunkText(string $text, int $size = 900, int $overlap = 150): array
    {
        $length = mb_strlen($text);
        if ($length <= $size) {
            return [$text];
        }

        $chunks = [];
        $step = max(100, $size - $overlap);
        for ($offset = 0; $offset < $length; $offset += $step) {
            $slice = trim(mb_substr($text, $offset, $size));
            if ($slice !== '') {
                $chunks[] = $slice;
            }
            if (($offset + $size) >= $length) {
                break;
            }
        }

        return $chunks;
    }

    /**
     * @return list<string>
     */
    private function tokenize(string $query): array
    {
        $lower = mb_strtolower($query);
        $parts = preg_split('/[^\p{L}\p{N}]+/u', $lower) ?: [];

        $tokens = [];
        foreach ($parts as $word) {
            $word = $this->stripSuffix($word);
            if (mb_strlen($word) >= 3 && ! isset(self::STOPWORDS[$word])) {
                $tokens[$word] = true;
            }
        }

        return array_keys($tokens);
    }

    /**
     * Buang akhiran "-nya" ("harganya" -> "harga") agar cocok dengan kata dasar
     * di dokumen. Pencocokan memakai substring, jadi kata dasar tetap menemukan
     * bentuk berimbuhan di dokumen. Akhiran -lah/-kah/-pun sengaja tidak
     * dibuang karena merusak kata dasar ("masalah" -> "masa").
     */
    private function stripSuffix(string $word): string
    {
        if (mb_strlen($word) > 5) {
            $stripped = preg_replace('/nya$/u', '', $word);
            if (is_string($stripped) && mb_strlen($stripped) >= 3) {
                return $stripped;
            }
        }

        return $word;
    }

    /**
     * @param  list<string>  $tokens
     */
    private function scoreChunk(string $haystack, array $tokens, int $weight): int
    {
        $score = 0;
        foreach ($tokens as $token) {
            $count = mb_substr_count($haystack, $token);
            if ($count > 0) {
                $score += $weight * (2 + min(3, $count));
            }
        }

        return $score;
    }

    /**
     * Kata umum (Indonesia & Inggris) yang muncul di hampir semua teks dan
     * hanya mengacaukan peringkat.
     */
    private const STOPWORDS = [
        // Indonesia
        'yang' => true, 'dan' => true, 'ini' => true, 'itu' => true, 'apa' => true,
        'untuk' => true, 'dengan' => true, 'dari' => true, 'pada' => true, 'dalam' => true,
        'ada' => true, 'adalah' => true, 'akan' => true, 'atau' => true, 'juga' => true,
        'saya' => true, 'kami' => true, 'kita' => true, 'anda' => true, 'kamu' => true,
        'mereka' => true, 'bisa' => true, 'dapat' => true, 'tidak' => true, 'bukan' => true,
        'sudah' => true, 'belum' => true, 'masih' => true, 'saja' => true, 'lagi' => true,
        'oleh' => true, 'karena' => true, 'jika' => true, 'kalau' => true, 'agar' => true,
        'supaya' => true, 'bagaimana' => true, 'gimana' => true, 'mengapa' => true, 'kenapa' => true,
        'kapan' => true, 'dimana' => true, 'mana' => true, 'siapa' => true, 'berapa' => true,
        'apakah' => true, 'bagai' => true, 'mohon' => true, 'tolong' => true, 'halo' => true,
        'hai' => true, 'kabar' => true, 'terima' => true, 'kasih' => true, 'nya' => true, 'para' => true,
        'seperti' => true, 'secara' => true, 'tentang' => true, 'mengenai' => true, 'seputar' => true,
        'lebih' => true, 'sangat' => true, 'tersebut' => true, 'serta' => true, 'harus' => true,
        'boleh' => true, 'mau' => true, 'ingin' => true, 'punya' => true, 'per' => true,
        'jelaskan' => true, 'sebutkan' => true, 'tahu' => true, 'info' => true, 'informasi' => true,
        // English
        'the' => true, 'and' => true, 'for' => true, 'with' => true, 'this' => true,
        'that' => true, 'what' => true, 'how' => true, 'why' => true, 'when' => true,
        'where' => true, 'who' => true, 'which' => true, 'are' => true, 'was' => true,
        'can' => true, 'you' => true, 'your' => true, 'our' => true, 'about' => true,
        'from' => true, 'have' => true, 'has' => true, 'does' => true, 'did' => true,
        'not' => true, 'any' => true, 'please' => true, 'tell' => true, 'there' => true,
    ];
}
