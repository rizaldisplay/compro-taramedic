<?php

namespace App\Filament\Pages;

use App\Models\AiSetting;
use BackedEnum;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use UnitEnum;

/**
 * @property Schema $form
 */
class AiSettingsPage extends Page
{
    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedSparkles;

    protected static string|UnitEnum|null $navigationGroup = 'AI Assistant';

    protected static ?string $navigationLabel = 'Pengaturan AI & Key';

    protected static ?string $title = 'Pengaturan AI & API Key';

    protected string $view = 'filament.pages.ai-settings-page';

    /** @var array<string, mixed>|null */
    public ?array $data = [];

    public function mount(): void
    {
        $setting = AiSetting::current();

        $this->form->fill([
            'is_enabled' => $setting->is_enabled,
            'base_url' => $setting->resolvedBaseUrl(),
            'api_key' => $setting->api_key,
            'model' => $setting->model ?: config('ai.default_model', 'deepseek-flash'),
            'assistant_name' => $setting->assistant_name,
            'welcome_message' => $setting->welcome_message,
            'system_prompt' => $setting->system_prompt,
            'temperature' => $setting->temperature ?? 0.30,
        ]);
    }

    public function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Koneksi & API Key AI')
                    ->description('Jika API Key dikosongkan, sistem otomatis memakai DEEPSEEK_KEY dari file .env.')
                    ->columns(2)
                    ->schema([
                        Toggle::make('is_enabled')
                            ->label('Aktifkan AI Chat di Pojok Kanan Website')
                            ->default(true)
                            ->columnSpanFull(),
                        TextInput::make('base_url')
                            ->label('Base URL (OpenAI-Compatible)')
                            ->url()
                            ->required()
                            ->default('https://router.ariaseta.com/v1')
                            ->placeholder('https://router.ariaseta.com/v1'),
                        Select::make('model')
                            ->label('Model AI')
                            ->options(config('ai.models', [
                                'deepseek-flash' => 'deepseek-flash',
                                'deepseek-v4-flash' => 'deepseek-v4-flash',
                                'deepseek-v4.1-flash-1017' => 'deepseek-v4.1-flash-1017',
                                'deepseek-v4.1-flash:fast' => 'deepseek-v4.1-flash:fast',
                                'deepseek-v4.1-flash:night' => 'deepseek-v4.1-flash:night',
                            ]))
                            ->required(),
                        TextInput::make('api_key')
                            ->label('API Key (Opsional, Override .env)')
                            ->password()
                            ->revealable()
                            ->placeholder(config('ai.api_key') ? 'Menggunakan DEEPSEEK_KEY dari .env' : 'Masukkan API Key')
                            ->helperText(config('ai.api_key')
                                ? 'Status .env: DEEPSEEK_KEY terdeteksi. Isi kolom ini hanya jika ingin mengganti key dari CMS.'
                                : 'DEEPSEEK_KEY belum ada di .env. Silakan isi API Key di sini.')
                            ->columnSpanFull(),
                    ]),
                Section::make('Perilaku & Tampilan Asisten')
                    ->columns(2)
                    ->schema([
                        TextInput::make('assistant_name')
                            ->label('Nama Asisten')
                            ->required()
                            ->maxLength(100),
                        TextInput::make('temperature')
                            ->label('Temperature (0.0 – 1.0)')
                            ->numeric()
                            ->minValue(0)
                            ->maxValue(1)
                            ->step(0.1)
                            ->default(0.3),
                        Textarea::make('welcome_message')
                            ->label('Pesan Sambutan Awal')
                            ->rows(2)
                            ->columnSpanFull(),
                        Textarea::make('system_prompt')
                            ->label('System Prompt / Instruksi Asisten')
                            ->rows(5)
                            ->columnSpanFull(),
                    ]),
            ])
            ->statePath('data');
    }

    public function save(): void
    {
        $state = $this->form->getState();

        $setting = AiSetting::query()->first() ?? new AiSetting();
        $setting->fill([
            'is_enabled' => (bool) ($state['is_enabled'] ?? true),
            'base_url' => trim((string) ($state['base_url'] ?? 'https://router.ariaseta.com/v1')),
            'api_key' => filled($state['api_key'] ?? null) ? trim((string) $state['api_key']) : null,
            'model' => (string) ($state['model'] ?? 'deepseek-flash'),
            'assistant_name' => trim((string) ($state['assistant_name'] ?? 'Asisten TARAMEDIC')),
            'welcome_message' => $state['welcome_message'] ?? null,
            'system_prompt' => $state['system_prompt'] ?? null,
            'temperature' => (float) ($state['temperature'] ?? 0.30),
        ]);
        $setting->save();

        Notification::make()
            ->title('Pengaturan AI berhasil disimpan')
            ->success()
            ->send();
    }
}
