<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AiSetting extends Model
{
    protected $fillable = [
        'is_enabled',
        'base_url',
        'api_key',
        'model',
        'assistant_name',
        'welcome_message',
        'system_prompt',
        'temperature',
    ];

    protected $casts = [
        'is_enabled' => 'boolean',
        'temperature' => 'float',
        'api_key' => 'encrypted',
    ];

    public static function current(): self
    {
        return static::query()->first() ?? new static([
            'is_enabled' => true,
            'base_url' => config('ai.base_url', 'https://router.ariaseta.com/v1'),
            'api_key' => null,
            'model' => config('ai.default_model', 'deepseek-flash'),
            'assistant_name' => 'Asisten TARAMEDIC',
            'welcome_message' => 'Halo! Saya asisten virtual TARAMEDIC. Tanyakan seputar produk, modul klinik, alur implementasi, atau dokumen resmi kami.',
            'system_prompt' => 'Anda adalah asisten virtual resmi TARAMEDIC (PT Padat Karya Teknologi). Jawab pertanyaan pengunjung secara ramah, ringkas, akurat, dan profesional dalam bahasa yang sama dengan pengguna (Indonesia atau Inggris). Prioritaskan informasi dari dokumen referensi (RAG) yang diberikan. Jika informasi tidak tersedia di dokumen, sampaikan dengan jujur dan arahkan pengguna untuk menghubungi tim TARAMEDIC melalui halaman Hubungi Kami atau Request Demo.',
            'temperature' => 0.30,
        ]);
    }

    public function resolvedApiKey(): string
    {
        $key = trim((string) ($this->api_key ?? ''));

        return $key !== '' ? $key : (string) config('ai.api_key', '');
    }

    public function resolvedBaseUrl(): string
    {
        $url = trim((string) ($this->base_url ?? ''));

        return rtrim($url !== '' ? $url : (string) config('ai.base_url', 'https://router.ariaseta.com/v1'), '/');
    }
}
