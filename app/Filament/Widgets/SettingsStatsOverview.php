<?php

namespace App\Filament\Widgets;

use App\Filament\Pages\Backups;
use App\Models\Setting;
use Filament\Support\Icons\Heroicon;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Number;
use Throwable;

class SettingsStatsOverview extends StatsOverviewWidget
{
    protected static bool $isDiscovered = false;

    protected ?string $pollingInterval = null;

    /**
     * @return array<int, Stat>
     */
    protected function getStats(): array
    {
        $settings = Setting::getSiteSettings();

        $socialChannels = array_filter([
            'Facebook' => $settings['facebook_url'] ?? '',
            'Instagram' => $settings['instagram_url'] ?? '',
            'YouTube' => $settings['youtube_url'] ?? '',
            'LinkedIn' => $settings['linkedin_url'] ?? '',
        ], fn (string $url): bool => trim($url) !== '');

        $activeSocialCount = count($socialChannels);
        $socialDescription = $activeSocialCount > 0
            ? implode(', ', array_keys($socialChannels))
            : 'No social links configured';

        $showBar = (bool) ($settings['show_notification_bar'] ?? true);
        $customBarText = trim((string) ($settings['notification_bar_text'] ?? ''));

        $backupStats = $this->getBackupSummary();

        return [
            Stat::make('Primary Contact', (string) ($settings['contact_person'] ?: 'Not set'))
                ->description("{$settings['phone']} · {$settings['email']}")
                ->descriptionIcon(Heroicon::OutlinedUserCircle)
                ->color('primary'),

            Stat::make('Social Channels', "{$activeSocialCount} / 4 active")
                ->description($socialDescription)
                ->descriptionIcon(Heroicon::OutlinedShare)
                ->color($activeSocialCount > 0 ? 'info' : 'gray'),

            Stat::make('Notification Bar', $showBar ? 'Visible' : 'Hidden')
                ->description($customBarText !== '' ? $customBarText : (string) $settings['farm_name'])
                ->descriptionIcon($showBar ? Heroicon::OutlinedBellAlert : Heroicon::OutlinedBellSlash)
                ->color($showBar ? 'success' : 'gray'),

            Stat::make('Latest Backup', $backupStats['latest'])
                ->description("{$backupStats['count']} archive(s) · {$backupStats['size']}")
                ->descriptionIcon(Heroicon::OutlinedArchiveBox)
                ->color($backupStats['count'] > 0 ? 'success' : 'warning')
                ->url(Backups::getUrl()),
        ];
    }

    /**
     * @return array{count: int, size: string, latest: string}
     */
    protected function getBackupSummary(): array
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

        return [
            'count' => $count,
            'size' => Number::fileSize($totalBytes, precision: 2),
            'latest' => $latestTimestamp !== null
                ? Carbon::createFromTimestamp($latestTimestamp)->diffForHumans()
                : 'No backups yet',
        ];
    }
}
