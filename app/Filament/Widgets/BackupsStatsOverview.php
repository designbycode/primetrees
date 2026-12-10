<?php

namespace App\Filament\Widgets;

use App\Models\Setting;
use Filament\Support\Icons\Heroicon;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Number;
use Throwable;

class BackupsStatsOverview extends StatsOverviewWidget
{
    protected static bool $isDiscovered = false;

    protected ?string $pollingInterval = null;

    /**
     * @return array<int, Stat>
     */
    protected function getStats(): array
    {
        $disks = config('backup.backup.destination.disks', ['local']);
        $disks = array_values(array_filter(is_array($disks) ? $disks : [$disks]));
        $directory = trim((string) config('backup.backup.name', 'laravel-backup'), '/');

        $count = 0;
        $totalBytes = 0;
        $latestTimestamp = null;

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

                    $count++;
                    $totalBytes += (int) $disk->size($filePath);
                    $timestamp = (int) $disk->lastModified($filePath);

                    if ($latestTimestamp === null || $timestamp > $latestTimestamp) {
                        $latestTimestamp = $timestamp;
                    }
                }
            } catch (Throwable) {
                continue;
            }
        }

        $latestAge = $latestTimestamp !== null
            ? Carbon::createFromTimestamp($latestTimestamp)->diffForHumans()
            : 'Never';
        $latestExact = $latestTimestamp !== null
            ? Carbon::createFromTimestamp($latestTimestamp)->format('Y-m-d H:i')
            : 'No archives created yet';

        $notificationEmail = trim((string) Setting::get('backup_notification_email', ''));

        return [
            Stat::make('Total Backups', number_format($count))
                ->description($count === 1 ? '1 archive stored' : "{$count} archives stored")
                ->descriptionIcon(Heroicon::OutlinedArchiveBox)
                ->color($count > 0 ? 'primary' : 'gray'),

            Stat::make('Storage Used', Number::fileSize($totalBytes, precision: 2))
                ->description('Combined zip archive size')
                ->descriptionIcon(Heroicon::OutlinedCircleStack)
                ->color('info'),

            Stat::make('Latest Backup', $latestAge)
                ->description($latestExact)
                ->descriptionIcon(Heroicon::OutlinedClock)
                ->color($latestTimestamp !== null ? 'success' : 'warning'),

            Stat::make('Destination', implode(', ', $disks) ?: 'local')
                ->description($notificationEmail !== '' ? "Alerts: {$notificationEmail}" : "Folder: {$directory}")
                ->descriptionIcon(Heroicon::OutlinedServerStack)
                ->color('gray'),
        ];
    }
}
