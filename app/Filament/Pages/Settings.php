<?php

namespace App\Filament\Pages;

use App\Filament\Widgets\SettingsStatsOverview;
use App\Models\Setting;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Schemas\Components\Actions;
use Filament\Schemas\Components\EmbeddedSchema;
use Filament\Schemas\Components\Form;
use Filament\Schemas\Components\Grid;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Tabs;
use Filament\Schemas\Components\Tabs\Tab;
use Filament\Schemas\Schema;
use Filament\Support\Enums\Alignment;
use Filament\Support\Icons\Heroicon;
use Filament\Widgets\Widget;
use UnitEnum;

/**
 * @property-read Schema $form
 */
class Settings extends Page
{
    protected static string|UnitEnum|null $navigationGroup = 'Settings';

    protected static ?int $navigationSort = 1;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedCog6Tooth;

    protected static ?string $navigationLabel = 'Site Settings';

    protected static ?string $title = 'Site Settings';

    /**
     * @var array<string, mixed>|null
     */
    public ?array $data = [];

    public function mount(): void
    {
        $this->form->fill(Setting::getSiteSettings());
    }

    public function getHeaderWidgetsColumns(): int|array
    {
        return 1;
    }

    public function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Tabs::make('Settings')
                    ->persistTabInQueryString()
                    ->tabs([
                        Tab::make('Contact Information')
                            ->icon(Heroicon::OutlinedPhone)
                            ->schema([
                                Grid::make([
                                    'default' => 1,
                                    'lg' => 2,
                                ])
                                    ->schema([
                                        Section::make('Primary Contact')
                                            ->description('Displayed across the website header, footer, quote drawer, and PDF exports.')
                                            ->icon(Heroicon::OutlinedUserCircle)
                                            ->columns(2)
                                            ->schema([
                                                TextInput::make('contact_person')
                                                    ->label('Contact Person')
                                                    ->required()
                                                    ->maxLength(255)
                                                    ->columnSpanFull(),
                                                TextInput::make('phone')
                                                    ->label('Phone Number')
                                                    ->tel()
                                                    ->required()
                                                    ->maxLength(100),
                                                TextInput::make('whatsapp')
                                                    ->label('WhatsApp Number')
                                                    ->tel()
                                                    ->helperText('Optional direct WhatsApp line.')
                                                    ->maxLength(100),
                                                TextInput::make('email')
                                                    ->label('Email Address')
                                                    ->email()
                                                    ->required()
                                                    ->maxLength(255)
                                                    ->columnSpanFull(),
                                            ]),

                                        Section::make('Nursery Address')
                                            ->description('Physical farm location shown on the visit page, footer, and availability PDF.')
                                            ->icon(Heroicon::OutlinedMapPin)
                                            ->columns(1)
                                            ->schema([
                                                TextInput::make('farm_name')
                                                    ->label('Farm / Venue Name')
                                                    ->required()
                                                    ->maxLength(255),
                                                TextInput::make('street_address')
                                                    ->label('Street Address')
                                                    ->required()
                                                    ->maxLength(255),
                                                TextInput::make('city_postal')
                                                    ->label('City, Postal Code & Province')
                                                    ->required()
                                                    ->maxLength(255),
                                            ]),
                                    ]),
                            ]),

                        Tab::make('Hours & Location')
                            ->icon(Heroicon::OutlinedClock)
                            ->schema([
                                Grid::make([
                                    'default' => 1,
                                    'lg' => 2,
                                ])
                                    ->schema([
                                        Section::make('Operating Hours')
                                            ->description('Displayed in the top notification bar, footer, and visit details.')
                                            ->icon(Heroicon::OutlinedClock)
                                            ->columns(1)
                                            ->schema([
                                                TextInput::make('weekday_hours')
                                                    ->label('Weekday Hours')
                                                    ->required()
                                                    ->maxLength(255),
                                                TextInput::make('weekend_hours')
                                                    ->label('Weekend Hours')
                                                    ->required()
                                                    ->maxLength(255),
                                            ]),

                                        Section::make('Map Coordinates')
                                            ->description('Used to pin the nursery on the interactive Leaflet map.')
                                            ->icon(Heroicon::OutlinedGlobeAlt)
                                            ->columns(2)
                                            ->schema([
                                                TextInput::make('map_latitude')
                                                    ->label('Latitude')
                                                    ->required()
                                                    ->maxLength(50),
                                                TextInput::make('map_longitude')
                                                    ->label('Longitude')
                                                    ->required()
                                                    ->maxLength(50),
                                            ]),
                                    ]),
                            ]),

                        Tab::make('Social Media')
                            ->icon(Heroicon::OutlinedShare)
                            ->schema([
                                Section::make('Social Media Profiles')
                                    ->description('Leave any field blank to hide that social link from the website footer.')
                                    ->icon(Heroicon::OutlinedShare)
                                    ->columns(2)
                                    ->schema([
                                        TextInput::make('facebook_url')
                                            ->label('Facebook URL')
                                            ->url()
                                            ->prefixIcon(Heroicon::OutlinedGlobeAlt)
                                            ->placeholder('https://www.facebook.com/...')
                                            ->maxLength(500),
                                        TextInput::make('instagram_url')
                                            ->label('Instagram URL')
                                            ->url()
                                            ->prefixIcon(Heroicon::OutlinedGlobeAlt)
                                            ->placeholder('https://www.instagram.com/...')
                                            ->maxLength(500),
                                        TextInput::make('youtube_url')
                                            ->label('YouTube URL')
                                            ->url()
                                            ->prefixIcon(Heroicon::OutlinedGlobeAlt)
                                            ->placeholder('https://www.youtube.com/...')
                                            ->maxLength(500),
                                        TextInput::make('linkedin_url')
                                            ->label('LinkedIn URL')
                                            ->url()
                                            ->prefixIcon(Heroicon::OutlinedGlobeAlt)
                                            ->placeholder('https://www.linkedin.com/...')
                                            ->maxLength(500),
                                    ]),
                            ]),

                        Tab::make('Site & Notifications')
                            ->icon(Heroicon::OutlinedBell)
                            ->schema([
                                Grid::make([
                                    'default' => 1,
                                    'lg' => 2,
                                ])
                                    ->schema([
                                        Section::make('Top Notification Bar')
                                            ->description('Controls the announcement strip at the top of the public site.')
                                            ->icon(Heroicon::OutlinedBell)
                                            ->schema([
                                                Toggle::make('show_notification_bar')
                                                    ->label('Show top notification bar')
                                                    ->helperText('Displays the nursery address, operating hours, and open/closed status.'),
                                                Textarea::make('notification_bar_text')
                                                    ->label('Custom Announcement Text')
                                                    ->rows(3)
                                                    ->helperText('Optional custom message to show in the top bar instead of the default address.'),
                                            ]),

                                        Section::make('Backup Notifications')
                                            ->description('Recipient for automated backup status alerts.')
                                            ->icon(Heroicon::OutlinedEnvelope)
                                            ->schema([
                                                TextInput::make('backup_notification_email')
                                                    ->label('Backup Notification Email')
                                                    ->email()
                                                    ->helperText('Email address for backup status alerts.')
                                                    ->maxLength(255),
                                            ]),
                                    ]),
                            ]),
                    ]),
            ])
            ->statePath('data');
    }

    public function content(Schema $schema): Schema
    {
        return $schema
            ->components([
                Form::make([EmbeddedSchema::make('form')])
                    ->id('form')
                    ->livewireSubmitHandler('save')
                    ->footer([
                        Actions::make([
                            Action::make('save')
                                ->label('Save Settings')
                                ->icon(Heroicon::OutlinedCheck)
                                ->submit('save'),
                        ])->alignment(Alignment::End),
                    ]),
            ]);
    }

    public function save(): void
    {
        $data = $this->form->getState();

        $groups = [
            'contact_person' => 'contact',
            'phone' => 'contact',
            'email' => 'contact',
            'whatsapp' => 'contact',
            'farm_name' => 'contact',
            'street_address' => 'contact',
            'city_postal' => 'contact',
            'weekday_hours' => 'hours',
            'weekend_hours' => 'hours',
            'map_latitude' => 'location',
            'map_longitude' => 'location',
            'facebook_url' => 'social',
            'instagram_url' => 'social',
            'youtube_url' => 'social',
            'linkedin_url' => 'social',
            'show_notification_bar' => 'site',
            'notification_bar_text' => 'site',
            'backup_notification_email' => 'backup',
        ];

        foreach ($data as $key => $value) {
            Setting::set($key, $value, $groups[$key] ?? 'general');
        }

        Notification::make()
            ->title('Settings saved successfully')
            ->success()
            ->send();
    }

    /**
     * @return array<Action>
     */
    protected function getHeaderActions(): array
    {
        return [
            Action::make('manageBackups')
                ->label('Manage Backups')
                ->icon(Heroicon::OutlinedArchiveBox)
                ->color('gray')
                ->url(Backups::getUrl()),
        ];
    }

    /**
     * @return array<class-string<Widget>>
     */
    protected function getHeaderWidgets(): array
    {
        return [
            SettingsStatsOverview::class,
        ];
    }
}
