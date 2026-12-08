<?php

namespace App\Filament\Resources;

use App\Filament\Resources\AiDocumentResource\Pages;
use App\Models\AiDocument;
use App\Services\PdfRagService;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Notifications\Notification;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Support\Facades\Storage;
use UnitEnum;

class AiDocumentResource extends Resource
{
    protected static ?string $model = AiDocument::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedDocumentArrowUp;

    protected static string|UnitEnum|null $navigationGroup = 'AI Assistant';

    protected static ?string $navigationLabel = 'Dokumen RAG (PDF)';

    protected static ?string $modelLabel = 'Dokumen RAG';

    protected static ?string $pluralModelLabel = 'Dokumen RAG (PDF)';

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Upload Dokumen PDF untuk Knowledge Base AI')
                    ->columns(2)
                    ->schema([
                        TextInput::make('title')
                            ->label('Judul Dokumen')
                            ->required()
                            ->maxLength(255),
                        Toggle::make('is_active')
                            ->label('Aktif digunakan oleh AI')
                            ->default(true),
                        FileUpload::make('file_path')
                            ->label('File PDF')
                            ->disk('local')
                            ->directory('ai-rag-pdfs')
                            ->acceptedFileTypes(['application/pdf'])
                            ->maxSize(20480)
                            ->storeFileNamesIn('file_name')
                            ->required()
                            ->columnSpanFull(),
                        Textarea::make('extracted_text')
                            ->label('Hasil Ekstraksi Teks PDF (Otomatis saat disimpan)')
                            ->rows(10)
                            ->helperText('Teks ini diekstrak otomatis dari PDF ketika disimpan dan digunakan sebagai konteks RAG saat pengguna bertanya di chat.')
                            ->columnSpanFull(),
                    ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('updated_at', 'desc')
            ->columns([
                TextColumn::make('title')
                    ->label('Judul Dokumen')
                    ->searchable(),
                TextColumn::make('file_name')
                    ->label('Nama File')
                    ->placeholder('—')
                    ->limit(35),
                IconColumn::make('is_active')
                    ->label('Aktif')
                    ->boolean(),
                TextColumn::make('extracted_text')
                    ->label('Karakter Teks')
                    ->formatStateUsing(fn (?string $state): string => number_format(mb_strlen((string) $state)).' karakter'),
                TextColumn::make('extracted_at')
                    ->label('Terakhir Diekstrak')
                    ->dateTime('d M Y H:i')
                    ->placeholder('Belum'),
            ])
            ->recordActions([
                Action::make('reextract')
                    ->label('Ekstrak Ulang')
                    ->icon(Heroicon::OutlinedArrowPath)
                    ->action(function (AiDocument $record, PdfRagService $rag): void {
                        $path = Storage::disk('local')->path($record->file_path);
                        $text = $rag->extractTextFromFile($path);
                        $record->update([
                            'extracted_text' => $text,
                            'extracted_at' => now(),
                        ]);

                        Notification::make()
                            ->title($text !== '' ? 'Teks PDF berhasil diekstrak' : 'Teks PDF kosong atau tidak terbaca')
                            ->status($text !== '' ? 'success' : 'warning')
                            ->send();
                    }),
                EditAction::make(),
                DeleteAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListAiDocuments::route('/'),
            'create' => Pages\CreateAiDocument::route('/create'),
            'edit' => Pages\EditAiDocument::route('/{record}/edit'),
        ];
    }
}
