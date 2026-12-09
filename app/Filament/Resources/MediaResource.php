<?php

namespace App\Filament\Resources;

use App\Filament\Resources\MediaResource\Pages;
use App\Models\Media;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\KeyValue;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class MediaResource extends Resource
{
    protected static ?string $model = Media::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedPhoto;

    protected static ?string $navigationLabel = 'Media & Screenshot';

    protected static ?string $modelLabel = 'Media';

    protected static ?string $pluralModelLabel = 'Media & Screenshot';

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('File & Informasi')
                    ->columns(2)
                    ->schema([
                        Select::make('kind')
                            ->label('Jenis')
                            ->options([
                                'screenshot' => 'Screenshot Aplikasi',
                                'media' => 'Media Umum',
                            ])
                            ->default('screenshot')
                            ->required(),
                        TextInput::make('title')
                            ->label('Judul')
                            ->required()
                            ->maxLength(255),
                        FileUpload::make('file_path')
                            ->label('File Gambar')
                            ->disk('public')
                            ->directory('website-media')
                            ->image()
                            ->acceptedFileTypes(['image/png', 'image/jpeg', 'image/webp'])
                            ->maxSize(10240)
                            ->required()
                            ->columnSpanFull(),
                        Toggle::make('approved')
                            ->label('Disetujui untuk Publik')
                            ->default(false),
                        Toggle::make('sanitized')
                            ->label('Sudah Disanitasi (Tanpa Data Pasien)')
                            ->default(false),
                        KeyValue::make('metadata')
                            ->label('Metadata (module, alt, caption, version)')
                            ->columnSpanFull(),
                    ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                ImageColumn::make('file_path')
                    ->label('Preview')
                    ->disk('public'),
                TextColumn::make('title')
                    ->label('Judul')
                    ->searchable(),
                TextColumn::make('kind')
                    ->label('Jenis')
                    ->badge(),
                IconColumn::make('approved')
                    ->label('Approved')
                    ->boolean(),
                IconColumn::make('sanitized')
                    ->label('Sanitized')
                    ->boolean(),
                TextColumn::make('updated_at')
                    ->label('Diperbarui')
                    ->dateTime('d M Y')
                    ->sortable(),
            ])
            ->recordActions([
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
            'index' => Pages\ListMedia::route('/'),
            'create' => Pages\CreateMedia::route('/create'),
            'edit' => Pages\EditMedia::route('/{record}/edit'),
        ];
    }
}
