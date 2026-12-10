<?php

namespace App\Filament\Pages;

use App\Filament\Widgets\BackupsStatsOverview;
use App\Models\Setting;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Infolists\Components\TextEntry;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Schemas\Components\EmbeddedTable;
use Filament\Schemas\Components\Grid;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Concerns\InteractsWithTable;
use Filament\Tables\Contracts\HasTable;
use Filament\Tables\Table;
use Filament\Widgets\Widget;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Number;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Throwable;
use UnitEnum;

class Backups extends Page implements HasTable
{
    use InteractsWithTable;

    protected static string|UnitEnum|null $navigationGroup = 'Settings';

    protected static ?int $navigationSort = 2;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedArchiveBox;

    protected static ?string $navigationLabel = 'Backups';

    protected static ?string $title = 'Project & Database Backups';

    /**
     * @return array<class-string<Widget>>
     */
    protected function getHeaderWidgets(): array
    {
        return [
            BackupsStatsOverview::class,
        ];
    }

    public function getHeaderWidgetsColumns(): int|array
    {
        return 1;
    }

    /**
     * @return array<Action>
     */
    protected function getHeaderActions(): array
    {
        return [
            Action::make('siteSettings')
                ->label('Site Settings')
                ->icon(Heroicon::OutlinedCog6Tooth)
                ->color('gray')
                ->url(Settings::getUrl()),

            Action::make('createFullBackup')
                ->label('Full Backup (Files & DB)')
                ->icon(Heroicon::OutlinedArchiveBoxArrowDown)
                ->color('primary')
                ->requiresConfirmation()
                ->modalHeading('Create Full Backup')
                ->modalDescription('This will archive your project files and database into a zip file.')
                ->action(fn () => $this->runBackup()),

            Action::make('createDbBackup')
                ->label('Database Only')
                ->icon(Heroicon::OutlinedCircleStack)
                ->color('gray')
                ->requiresConfirmation()
                ->modalHeading('Backup Database Only')
                ->modalDescription('This will create a backup archive of the database.')
                ->action(fn () => $this->runBackup(onlyDb: true)),

            Action::make('createFilesBackup')
                ->label('Files Only')
                ->icon(Heroicon::OutlinedFolder)
                ->color('gray')
                ->requiresConfirmation()
                ->modalHeading('Backup Files Only')
                ->modalDescription('This will create a backup archive of your project files.')
                ->action(fn () => $this->runBackup(onlyFiles: true)),
        ];
    }

    /**
     * @param  Model|array<string, mixed>  $record
     */
    public function getTableRecordKey(Model|array $record): string
    {
        if ($record instanceof Model) {
            return (string) $record->getKey();
        }

        return base64_encode(($record['disk'] ?? '').'|'.($record['path'] ?? ''));
    }

    public function table(Table $table): Table
    {
        return $table
            ->records(fn (): array => $this->getBackups())
            ->heading('Backup Archives')
            ->description('Download or manage existing project and database backup archives.')
            ->columns([
                TextColumn::make('name')
                    ->label('Archive')
                    ->weight('medium')
                    ->icon(Heroicon::OutlinedArchiveBox),
                TextColumn::make('disk')
                    ->label('Disk')
                    ->badge()
                    ->color('gray'),
                TextColumn::make('size')
                    ->label('Size'),
                TextColumn::make('last_modified')
                    ->label('Created')
                    ->description(fn (array $record): string => (string) ($record['age'] ?? '')),
            ])
            ->recordActions([
                Action::make('download')
                    ->label('Download')
                    ->icon(Heroicon::OutlinedArrowDownTray)
                    ->color('gray')
                    ->action(fn (array $record): StreamedResponse => $this->downloadBackup(
                        (string) $record['disk'],
                        (string) $record['path'],
                    )),
                Action::make('delete')
                    ->label('Delete')
                    ->icon(Heroicon::OutlinedTrash)
                    ->color('danger')
                    ->requiresConfirmation()
                    ->modalHeading('Delete Backup')
                    ->modalDescription(fn (array $record): string => "Are you sure you want to delete {$record['name']}?")
                    ->action(fn (array $record) => $this->deleteBackup(
                        (string) $record['disk'],
                        (string) $record['path'],
                    )),
            ])
            ->emptyStateHeading('No backup archives found yet')
            ->emptyStateDescription('Use the backup actions in the header to create a full, database, or files backup.')
            ->emptyStateIcon(Heroicon::OutlinedArchiveBox);
    }

    public function content(Schema $schema): Schema
    {
        return $schema
            ->components([
                EmbeddedTable::make(),

                Grid::make([
                    'default' => 1,
                    'lg' => 2,
                ])
                    ->schema([
                        Section::make('Backup Scope')
                            ->description('Files and database connections included by spatie/laravel-backup.')
                            ->icon(Heroicon::OutlinedCircleStack)
                            ->schema([
                                TextEntry::make('include_paths')
                                    ->label('Included Paths')
                                    ->badge()
                                    ->color('success')
                                    ->state(fn (): array => $this->getBackupConfigSummary()['include_paths']),
                                TextEntry::make('exclude_paths')
                                    ->label('Excluded Paths')
                                    ->badge()
                                    ->color('gray')
                                    ->state(fn (): array => $this->getBackupConfigSummary()['exclude_paths']),
                                TextEntry::make('databases')
                                    ->label('Databases')
                                    ->badge()
                                    ->color('info')
                                    ->state(fn (): array => $this->getBackupConfigSummary()['databases']),
                            ]),

                        Section::make('Destination & Notifications')
                            ->description('Storage disks and alert recipient configured for backups.')
                            ->icon(Heroicon::OutlinedServerStack)
                            ->schema([
                                TextEntry::make('disks')
                                    ->label('Destination Disk(s)')
                                    ->badge()
                                    ->color('primary')
                                    ->state(fn (): array => $this->getBackupConfigSummary()['disks']),
                                TextEntry::make('directory')
                                    ->label('Archive Directory')
                                    ->state(fn (): string => $this->getBackupConfigSummary()['directory']),
                                TextEntry::make('notification_email')
                                    ->label('Notification Email')
                                    ->state(fn (): string => $this->getBackupConfigSummary()['notification_email'] ?: 'Not configured'),
                            ]),
                    ]),
            ]);
    }

    public function runBackup(bool $onlyDb = false, bool $onlyFiles = false): void
    {
        if (function_exists('set_time_limit')) {
            @set_time_limit(0);
        }

        $options = [
            '--disable-notifications' => true,
        ];

        if ($onlyDb) {
            $options['--only-db'] = true;
        } elseif ($onlyFiles) {
            $options['--only-files'] = true;
        }

        try {
            $exitCode = Artisan::call('backup:run', $options);

            if ($exitCode === 0) {
                Notification::make()
                    ->title('Backup completed successfully')
                    ->body(trim(Artisan::output()) ?: 'Your backup archive has been created.')
                    ->success()
                    ->send();

                return;
            }

            Notification::make()
                ->title('Backup failed')
                ->body(trim(Artisan::output()) ?: 'The backup command exited with a non-zero status.')
                ->danger()
                ->send();
        } catch (Throwable $exception) {
            Notification::make()
                ->title('Backup error')
                ->body($exception->getMessage())
                ->danger()
                ->send();
        }
    }

    /**
     * @return array<string, array{
     *     disk: string,
     *     path: string,
     *     name: string,
     *     size: string,
     *     bytes: int,
     *     last_modified: string,
     *     age: string,
     *     timestamp: int
     * }>
     */
    public function getBackups(): array
    {
        $disks = $this->getConfiguredDisks();
        $directory = $this->getBackupDirectory();
        $backups = [];

        foreach ($disks as $diskName) {
            try {
                $disk = Storage::disk($diskName);

                if (! $disk->exists($directory)) {
                    continue;
                }

                foreach ($disk->files($directory) as $filePath) {
                    if (! str_ends_with(strtolower($filePath), '.zip')) {
                        continue;
                    }

                    $bytes = (int) $disk->size($filePath);
                    $timestamp = (int) $disk->lastModified($filePath);
                    $date = Carbon::createFromTimestamp($timestamp);
                    $key = base64_encode($diskName.'|'.$filePath);

                    $backups[$key] = [
                        'disk' => $diskName,
                        'path' => $filePath,
                        'name' => basename($filePath),
                        'size' => Number::fileSize($bytes, precision: 2),
                        'bytes' => $bytes,
                        'last_modified' => $date->format('Y-m-d H:i:s'),
                        'age' => $date->diffForHumans(),
                        'timestamp' => $timestamp,
                    ];
                }
            } catch (Throwable) {
                continue;
            }
        }

        uasort($backups, fn (array $a, array $b): int => $b['timestamp'] <=> $a['timestamp']);

        return $backups;
    }

    /**
     * @return array{
     *     total_count: int,
     *     total_size: string,
     *     latest_backup: string,
     *     disks: string
     * }
     */
    public function getSummary(): array
    {
        $backups = array_values($this->getBackups());
        $totalBytes = array_sum(array_column($backups, 'bytes'));

        return [
            'total_count' => count($backups),
            'total_size' => Number::fileSize($totalBytes, precision: 2),
            'latest_backup' => $backups[0]['age'] ?? 'Never',
            'disks' => implode(', ', $this->getConfiguredDisks()),
        ];
    }

    /**
     * @return array{
     *     include_paths: list<string>,
     *     exclude_paths: list<string>,
     *     databases: list<string>,
     *     disks: list<string>,
     *     directory: string,
     *     notification_email: string
     * }
     */
    public function getBackupConfigSummary(): array
    {
        $includePaths = array_values(array_map(
            fn (string $path): string => str_replace(base_path(), '.', $path) ?: '.',
            (array) config('backup.backup.source.files.include', []),
        ));

        $excludePaths = array_values(array_map(
            fn (string $path): string => ltrim(str_replace(base_path(), '', $path), '\\/'),
            (array) config('backup.backup.source.files.exclude', []),
        ));

        return [
            'include_paths' => $includePaths,
            'exclude_paths' => $excludePaths,
            'databases' => array_values(array_filter((array) config('backup.backup.source.databases', []))),
            'disks' => $this->getConfiguredDisks(),
            'directory' => $this->getBackupDirectory(),
            'notification_email' => (string) Setting::get('backup_notification_email', ''),
        ];
    }

    public function downloadBackup(string $disk, string $path): StreamedResponse
    {
        abort_unless($this->isValidBackupPath($disk, $path), 404);

        return Storage::disk($disk)->download($path, basename($path));
    }

    public function deleteBackup(string $disk, string $path): void
    {
        if (! $this->isValidBackupPath($disk, $path)) {
            Notification::make()
                ->title('Backup not found')
                ->danger()
                ->send();

            return;
        }

        Storage::disk($disk)->delete($path);

        Notification::make()
            ->title('Backup deleted')
            ->body(basename($path).' has been removed.')
            ->success()
            ->send();
    }

    /**
     * @return list<string>
     */
    protected function getConfiguredDisks(): array
    {
        $disks = config('backup.backup.destination.disks', ['local']);

        return array_values(array_filter(is_array($disks) ? $disks : [$disks]));
    }

    protected function getBackupDirectory(): string
    {
        return trim((string) config('backup.backup.name', 'laravel-backup'), '/');
    }

    protected function isValidBackupPath(string $disk, string $path): bool
    {
        if (! in_array($disk, $this->getConfiguredDisks(), true)) {
            return false;
        }

        $directory = $this->getBackupDirectory();

        if (! str_starts_with($path, $directory.'/') || str_contains($path, '..')) {
            return false;
        }

        return Storage::disk($disk)->exists($path);
    }
}
