<?php

namespace App\Filament\Resources;

use App\Filament\Resources\LeadResource\Pages;
use App\Models\Lead;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\KeyValue;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

class LeadResource extends Resource
{
    protected static ?string $model = Lead::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedInboxArrowDown;

    protected static ?string $navigationLabel = 'Permintaan Demo & Konsultasi';

    protected static ?string $modelLabel = 'Lead';

    protected static ?string $pluralModelLabel = 'Permintaan Demo & Konsultasi';

    public static function canCreate(): bool
    {
        return false;
    }

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Data Pemohon & Fasilitas')
                    ->columns(2)
                    ->schema([
                        TextInput::make('type')->label('Jenis')->disabled(),
                        Select::make('status')
                            ->label('Status Tindak Lanjut')
                            ->options([
                                'new' => 'Baru',
                                'contacted' => 'Sudah Dihubungi',
                                'scheduled' => 'Jadwal Terkonfirmasi',
                                'closed' => 'Selesai',
                            ])
                            ->required(),
                        TextInput::make('name')->label('Nama')->disabled(),
                        TextInput::make('position')->label('Jabatan')->disabled(),
                        TextInput::make('clinic')->label('Nama Fasilitas / Klinik')->disabled(),
                        TextInput::make('clinic_type')->label('Jenis Fasilitas')->disabled(),
                        TextInput::make('email')->label('Email')->disabled(),
                        TextInput::make('whatsapp')->label('WhatsApp')->disabled(),
                        TextInput::make('branches')->label('Jumlah Cabang')->disabled(),
                    ]),
                Section::make('Detail & Catatan Admin')
                    ->schema([
                        KeyValue::make('details')
                            ->label('Detail Formulir')
                            ->disabled(),
                        Textarea::make('notes')
                            ->label('Catatan Tindak Lanjut')
                            ->rows(4),
                    ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->columns([
                TextColumn::make('type')
                    ->label('Jenis')
                    ->badge()
                    ->color(fn (string $state): string => $state === 'demo' ? 'info' : 'primary'),
                TextColumn::make('name')
                    ->label('Nama')
                    ->searchable(),
                TextColumn::make('clinic')
                    ->label('Klinik / Fasilitas')
                    ->searchable(),
                TextColumn::make('whatsapp')
                    ->label('WhatsApp')
                    ->searchable(),
                TextColumn::make('status')
                    ->label('Status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'new' => 'warning',
                        'contacted' => 'info',
                        'scheduled' => 'success',
                        default => 'gray',
                    }),
                TextColumn::make('created_at')
                    ->label('Masuk Pada')
                    ->dateTime('d M Y H:i')
                    ->sortable(),
            ])
            ->filters([
                SelectFilter::make('type')
                    ->label('Jenis')
                    ->options([
                        'consultation' => 'Konsultasi',
                        'demo' => 'Request Demo',
                    ]),
                SelectFilter::make('status')
                    ->options([
                        'new' => 'Baru',
                        'contacted' => 'Sudah Dihubungi',
                        'scheduled' => 'Terjadwal',
                        'closed' => 'Selesai',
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
            'index' => Pages\ListLeads::route('/'),
            'edit' => Pages\EditLead::route('/{record}/edit'),
        ];
    }
}
