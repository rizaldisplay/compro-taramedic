<?php

namespace App\Filament\Resources\AiDocumentResource\Pages;

use App\Filament\Resources\AiDocumentResource;
use App\Services\PdfRagService;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;
use Illuminate\Support\Facades\Storage;

class EditAiDocument extends EditRecord
{
    protected static string $resource = AiDocumentResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make(),
        ];
    }

    protected function afterSave(): void
    {
        $record = $this->record;
        if (! $record) {
            return;
        }

        $path = Storage::disk('local')->path($record->file_path);
        if (blank($record->extracted_text) || $record->wasChanged('file_path')) {
            $text = app(PdfRagService::class)->extractTextFromFile($path);
            $record->update([
                'extracted_text' => $text,
                'file_size' => is_file($path) ? filesize($path) : null,
                'extracted_at' => now(),
            ]);
        }
    }
}
