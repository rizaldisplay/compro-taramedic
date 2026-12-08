<?php

namespace App\Services;

use App\Models\AiDocument;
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

        return '';
    }

    /**
     * @return array{context: string, sources: list<string>}
     */
    public function retrieveRelevantContext(string $query, int $maxChars = 7500): array
    {
        $documents = AiDocument::query()
            ->where('is_active', true)
            ->whereNotNull('extracted_text')
            ->where('extracted_text', '!=', '')
            ->get();

        if ($documents->isEmpty()) {
            return ['context' => '', 'sources' => []];
        }

        $tokens = $this->tokenize($query);
        $scoredChunks = [];

        foreach ($documents as $doc) {
            $chunks = $this->chunkText((string) $doc->extracted_text, 900, 150);
            foreach ($chunks as $index => $chunk) {
                $score = $this->scoreChunk($chunk, $tokens);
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

        return array_values(array_unique(array_filter($parts, fn (string $word) => mb_strlen($word) >= 3)));
    }

    /**
     * @param  list<string>  $tokens
     */
    private function scoreChunk(string $chunk, array $tokens): int
    {
        if (empty($tokens)) {
            return 0;
        }

        $haystack = mb_strtolower($chunk);
        $score = 0;
        foreach ($tokens as $token) {
            $count = mb_substr_count($haystack, $token);
            if ($count > 0) {
                $score += 2 + min(3, $count);
            }
        }

        return $score;
    }
}
