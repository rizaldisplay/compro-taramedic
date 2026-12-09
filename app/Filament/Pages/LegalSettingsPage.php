<?php

namespace App\Filament\Pages;

use App\Models\Content;
use BackedEnum;
use Database\Seeders\LegalContentSeeder;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Tabs;
use Filament\Schemas\Components\Tabs\Tab;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use UnitEnum;

/**
 * @property Schema $form
 */
class LegalSettingsPage extends Page
{
    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedScale;

    protected static string|UnitEnum|null $navigationGroup = 'Pengaturan Website';

    protected static ?string $navigationLabel = 'Dokumen Legal';

    protected static ?string $title = 'Pengaturan Dokumen Legal';

    protected string $view = 'filament.pages.legal-settings-page';

    /** @var array<string, mixed>|null */
    public ?array $data = [];

    private const DOCS = [
        'kebijakan-privasi' => [
            'label' => 'Kebijakan Privasi',
            'sort' => 101,
        ],
        'syarat-ketentuan' => [
            'label' => 'Syarat & Ketentuan',
            'sort' => 102,
        ],
        'disclaimer' => [
            'label' => 'Disclaimer',
            'sort' => 103,
        ],
    ];

    public function mount(): void
    {
        $defaults = collect(LegalContentSeeder::defaults())
            ->keyBy(fn (array $item) => "{$item['slug']}:{$item['locale']}");

        $existing = Content::query()
            ->where('kind', 'page')
            ->whereIn('slug', array_keys(self::DOCS))
            ->get()
            ->keyBy(fn (Content $item) => "{$item->slug}:{$item->locale}");

        $state = [];
        foreach (array_keys(self::DOCS) as $slug) {
            foreach (['id', 'en'] as $locale) {
                $key = "{$slug}:{$locale}";
                $record = $existing->get($key);
                $default = $defaults->get($key);
                $fieldKey = str_replace('-', '_', $slug)."_{$locale}";

                $state[$fieldKey] = [
                    'title' => $record?->title ?? ($default['title'] ?? ''),
                    'excerpt' => $record?->excerpt ?? ($default['excerpt'] ?? ''),
                    'body' => $record?->body ?? ($default['body'] ?? ''),
                    'published' => $record ? ($record->status === 'published') : true,
                ];
            }
        }

        $this->form->fill($state);
    }

    public function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Tabs::make('LegalDocuments')
                    ->tabs([
                        $this->buildDocTab('kebijakan-privasi', 'Kebijakan Privasi'),
                        $this->buildDocTab('syarat-ketentuan', 'Syarat & Ketentuan'),
                        $this->buildDocTab('disclaimer', 'Disclaimer'),
                    ])
                    ->persistTabInQueryString(),
            ])
            ->statePath('data');
    }

    private function buildDocTab(string $slug, string $label): Tab
    {
        $prefix = str_replace('-', '_', $slug);

        return Tab::make($label)
            ->schema([
                Section::make("{$label} — Bahasa Indonesia (ID)")
                    ->collapsible()
                    ->schema([
                        Toggle::make("{$prefix}_id.published")
                            ->label('Publikasikan Halaman Ini (ID)')
                            ->default(true),
                        TextInput::make("{$prefix}_id.title")
                            ->label('Judul Halaman (ID)')
                            ->required()
                            ->maxLength(255),
                        Textarea::make("{$prefix}_id.excerpt")
                            ->label('Deskripsi Singkat / Excerpt (ID)')
                            ->rows(2),
                        Textarea::make("{$prefix}_id.body")
                            ->label('Isi Dokumen (ID)')
                            ->rows(12)
                            ->helperText('Gunakan format `## 01. Judul Bagian` untuk daftar isi otomatis, `### Subjudul`, dan `- ` untuk poin list.'),
                    ]),
                Section::make("{$label} — English (EN)")
                    ->collapsible()
                    ->collapsed()
                    ->schema([
                        Toggle::make("{$prefix}_en.published")
                            ->label('Publish This Page (EN)')
                            ->default(true),
                        TextInput::make("{$prefix}_en.title")
                            ->label('Page Title (EN)')
                            ->required()
                            ->maxLength(255),
                        Textarea::make("{$prefix}_en.excerpt")
                            ->label('Short Description / Excerpt (EN)')
                            ->rows(2),
                        Textarea::make("{$prefix}_en.body")
                            ->label('Document Body (EN)')
                            ->rows(12)
                            ->helperText('Use `## 01. Section Title` for automatic Table of Contents, `### Subheading`, and `- ` for bullet lists.'),
                    ]),
            ]);
    }

    public function save(): void
    {
        $state = $this->form->getState();

        foreach (self::DOCS as $slug => $meta) {
            $prefix = str_replace('-', '_', $slug);
            foreach (['id', 'en'] as $locale) {
                $entry = $state["{$prefix}_{$locale}"] ?? [];
                Content::updateOrCreate(
                    [
                        'kind' => 'page',
                        'slug' => $slug,
                        'locale' => $locale,
                    ],
                    [
                        'title' => trim((string) ($entry['title'] ?? $meta['label'])),
                        'excerpt' => $entry['excerpt'] ?? null,
                        'body' => $entry['body'] ?? '',
                        'status' => ! empty($entry['published']) ? 'published' : 'draft',
                        'approved' => true,
                        'sort_order' => $meta['sort'],
                    ],
                );
            }
        }

        Notification::make()
            ->title('Dokumen Legal berhasil disimpan & dipublikasikan')
            ->success()
            ->send();
    }
}
