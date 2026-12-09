<?php

namespace App\Filament\Resources\AiDocumentResource\Pages;

use App\Filament\Resources\AiDocumentResource;
use App\Services\PdfRagService;
use Filament\Notifications\Notification;
use Filament\Resources\Pages\CreateRecord;
use Illuminate\Support\Facades\Storage;

class CreateAiDocument extends CreateRecord
{
    protected static string $resource = AiDocumentResource::class;

    protected function afterCreate(): void
    {
        $record = $this->record;
        if (! $record || filled($record->extracted_text)) {
            return;
        }

        $path = Storage::disk('local')->path($record->file_path);
        $text = app(PdfRagService::class)->extractTextFromFile($path);
        $record->update([
            'extracted_text' => $text,
            'file_size' => is_file($path) ? filesize($path) : null,
            'extracted_at' => now(),
        ]);

        if ($text === '') {
            Notification::make()
                ->title('Teks PDF tidak terbaca')
                ->body('Dokumen tersimpan, tetapi tidak ada teks yang bisa diekstrak sehingga tidak akan dipakai oleh AI. Kemungkinan PDF hasil scan/gambar; unggah PDF yang teksnya bisa diseleksi.')
                ->warning()
                ->persistent()
                ->send();
        }
    }
}
