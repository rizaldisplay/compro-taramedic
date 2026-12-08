<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ContentResource\Pages;
use App\Models\Content;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\BulkActionGroup;
use Filament\Forms\Components\KeyValue;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

class ContentResource extends Resource
{
    protected static ?string $model = Content::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedDocumentText;

    protected static ?string $navigationLabel = 'Konten Website';

    protected static ?string $modelLabel = 'Konten';

    protected static ?string $pluralModelLabel = 'Konten Website';

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Informasi Utama')
                    ->columns(2)
                    ->schema([
                        Select::make('kind')
                            ->label('Jenis Konten')
                            ->options([
                                'page' => 'Halaman (Page)',
                                'solution' => 'Solusi',
                                'product' => 'Produk',
                                'submodule' => 'Submodul Produk',
                                'article' => 'Artikel',
                                'faq' => 'FAQ',
                                'testimonial' => 'Testimoni',
                                'settings' => 'Pengaturan Situs',
                            ])
                            ->required(),
                        Select::make('locale')
                            ->label('Bahasa')
                            ->options([
                                'id' => 'Indonesia (id)',
                                'en' => 'English (en)',
                            ])
                            ->default('id')
                            ->required(),
                        TextInput::make('title')
                            ->label('Judul')
                            ->required()
                            ->maxLength(255)
                            ->columnSpanFull(),
                        TextInput::make('slug')
                            ->label('Slug')
                            ->required()
                            ->maxLength(160),
                        TextInput::make('sort_order')
                            ->label('Urutan')
                            ->numeric()
                            ->default(0),
                        Textarea::make('excerpt')
                            ->label('Ringkasan / Excerpt')
                            ->rows(3)
                            ->columnSpanFull(),
                        Textarea::make('body')
                            ->label('Isi Konten')
                            ->rows(8)
                            ->columnSpanFull(),
                    ]),
                Section::make('Publikasi & Verifikasi')
                    ->columns(3)
                    ->schema([
                        Select::make('status')
                            ->label('Status')
                            ->options([
                                'draft' => 'Draft',
                                'published' => 'Published',
                            ])
                            ->default('draft')
                            ->required(),
                        Toggle::make('approved')
                            ->label('Disetujui (Approved)')
                            ->default(false),
                        Select::make('verification')
                            ->label('Status Verifikasi')
                            ->options([
                                'VERIFIED ACTIVE' => 'VERIFIED ACTIVE',
                                'PARTIAL' => 'PARTIAL',
                                'IN DEVELOPMENT' => 'IN DEVELOPMENT',
                            ])
                            ->nullable(),
                    ]),
                Section::make('Metadata (SEO, List, Konfigurasi)')
                    ->schema([
                        KeyValue::make('metadata')
                            ->label('Metadata')
                            ->keyLabel('Key')
                            ->valueLabel('Value')
                            ->addActionLabel('Tambah Metadata'),
                    ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('kind')
                    ->label('Jenis')
                    ->badge()
                    ->sortable(),
                TextColumn::make('title')
                    ->label('Judul')
                    ->searchable()
                    ->limit(45),
                TextColumn::make('slug')
                    ->label('Slug')
                    ->searchable()
                    ->toggleable(),
                TextColumn::make('locale')
                    ->label('Bahasa')
                    ->badge(),
                TextColumn::make('status')
                    ->label('Status')
                    ->badge()
                    ->color(fn (string $state): string => $state === 'published' ? 'success' : 'gray'),
                IconColumn::make('approved')
                    ->label('Approved')
                    ->boolean(),
                TextColumn::make('updated_at')
                    ->label('Diperbarui')
                    ->dateTime('d M Y H:i')
                    ->sortable(),
            ])
            ->filters([
                SelectFilter::make('kind')
                    ->label('Jenis')
                    ->options([
                        'page' => 'Halaman',
                        'solution' => 'Solusi',
                        'product' => 'Produk',
                        'submodule' => 'Submodul',
                        'article' => 'Artikel',
                        'faq' => 'FAQ',
                        'testimonial' => 'Testimoni',
                        'settings' => 'Pengaturan',
                    ]),
                SelectFilter::make('locale')
                    ->label('Bahasa')
                    ->options([
                        'id' => 'Indonesia',
                        'en' => 'English',
                    ]),
                SelectFilter::make('status')
                    ->options([
                        'draft' => 'Draft',
                        'published' => 'Published',
                    ]),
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
            'index' => Pages\ListContents::route('/'),
            'create' => Pages\CreateContent::route('/create'),
            'edit' => Pages\EditContent::route('/{record}/edit'),
        ];
    }
}
