<?php

namespace App\Filament\Resources\AiDocumentResource\Pages;

use App\Filament\Resources\AiDocumentResource;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;

class ListAiDocuments extends ListRecords
{
    protected static string $resource = AiDocumentResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }
}
