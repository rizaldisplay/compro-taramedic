<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AiSetting;
use App\Services\PdfRagService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class AiChatController extends Controller
{
    public function config(): JsonResponse
    {
        $setting = AiSetting::current();

        return response()->json([
            'enabled' => (bool) $setting->is_enabled && $setting->resolvedApiKey() !== '',
            'assistantName' => $setting->assistant_name ?: 'Asisten TARAMEDIC',
            'welcomeMessage' => $setting->welcome_message ?: 'Halo! Ada yang bisa saya bantu mengenai TARAMEDIC?',
            'model' => $setting->model ?: 'deepseek-flash',
        ]);
    }

    public function chat(Request $request, PdfRagService $rag): JsonResponse
    {
        $validated = $request->validate([
            'messages' => ['required', 'array', 'min:1', 'max:20'],
            'messages.*.role' => ['required', 'in:user,assistant'],
            'messages.*.content' => ['required', 'string', 'min:1', 'max:4000'],
        ]);

        $setting = AiSetting::current();
        if (! $setting->is_enabled) {
            return response()->json(['message' => 'AI Chat sedang dinonaktifkan.'], 503);
        }

        $apiKey = $setting->resolvedApiKey();
        if ($apiKey === '') {
            return response()->json(['message' => 'API Key AI belum dikonfigurasi.'], 503);
        }

        $recentMessages = array_slice($validated['messages'], -10);
        // Pertanyaan terakhir menjadi kueri utama; dua pertanyaan pengguna
        // sebelumnya ikut dipakai (bobot lebih kecil) agar pertanyaan lanjutan
        // seperti "berapa harganya?" tetap menemukan dokumen yang relevan.
        $userMessages = array_values(array_filter(
            $recentMessages,
            fn (array $m) => $m['role'] === 'user',
        ));
        $lastUserMessage = $userMessages === [] ? '' : $userMessages[count($userMessages) - 1]['content'];
        $previousUserMessages = array_slice(array_slice($userMessages, 0, -1), -2);
        $history = implode("\n", array_column($previousUserMessages, 'content'));

        $ragResult = $rag->retrieveRelevantContext($lastUserMessage, 7500, $history);
        $baseSystemPrompt = trim((string) ($setting->system_prompt ?? ''));
        if ($baseSystemPrompt === '') {
            $baseSystemPrompt = 'Anda adalah asisten virtual resmi TARAMEDIC. Jawab pertanyaan pengguna dengan ramah, akurat, dan ringkas.';
        }

        $systemContent = $baseSystemPrompt;
        if ($ragResult['context'] !== '') {
            $systemContent .= "\n\nBerikut adalah referensi dokumen resmi (RAG) yang harus Anda gunakan sebagai sumber utama jawaban:\n\n{$ragResult['context']}";
        }

        $payloadMessages = array_merge(
            [['role' => 'system', 'content' => $systemContent]],
            array_map(fn (array $m) => [
                'role' => $m['role'],
                'content' => $m['content'],
            ], $recentMessages),
        );

        $endpoint = $setting->resolvedBaseUrl().'/chat/completions';
        $model = $setting->model ?: config('ai.default_model', 'deepseek-flash');

        $verifySsl = config('ai.verify_ssl');
        if ($verifySsl === null) {
            $verifySsl = ! app()->isLocal();
        } else {
            $verifySsl = filter_var($verifySsl, FILTER_VALIDATE_BOOLEAN);
        }

        try {
            $response = Http::withToken($apiKey)
                ->withOptions(['verify' => $verifySsl])
                ->acceptJson()
                ->timeout(45)
                ->post($endpoint, [
                    'model' => $model,
                    'temperature' => $setting->temperature ?? 0.3,
                    'messages' => $payloadMessages,
                ]);

            if (! $response->successful()) {
                $errorDetail = $response->json('error.message') ?? $response->body();
                Log::warning('AI upstream error', [
                    'status' => $response->status(),
                    'detail' => is_string($errorDetail) ? mb_substr($errorDetail, 0, 300) : null,
                ]);

                return response()->json([
                    'message' => 'Gagal menghubungi layanan AI.',
                    'detail' => config('app.debug') && is_string($errorDetail)
                        ? mb_substr($errorDetail, 0, 300)
                        : null,
                ], 502);
            }

            $reply = $response->json('choices.0.message.content');
            if (! is_string($reply) || trim($reply) === '') {
                return response()->json([
                    'message' => 'Respons AI kosong.',
                ], 502);
            }

            return response()->json([
                'reply' => trim($reply),
                'model' => $model,
                'sources' => $ragResult['sources'],
            ]);
        } catch (\Throwable $e) {
            Log::warning('AI chat connection failed', ['error' => $e->getMessage()]);

            return response()->json([
                'message' => 'Terjadi gangguan koneksi ke layanan AI.',
            ], 502);
        }
    }
}
