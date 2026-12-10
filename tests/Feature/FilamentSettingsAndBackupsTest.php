<?php

use App\Filament\Pages\Backups;
use App\Filament\Pages\Settings;
use App\Filament\Widgets\BackupsStatsOverview;
use App\Filament\Widgets\SettingsStatsOverview;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Livewire\Livewire;

test('filament site settings page renders stats cards and saves settings', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    expect(SettingsStatsOverview::isDiscovered())->toBeFalse();

    Livewire::test(SettingsStatsOverview::class)
        ->assertOk()
        ->assertSee('Primary Contact')
        ->assertSee('Social Channels')
        ->assertSee('Notification Bar')
        ->assertSee('Latest Backup');

    Livewire::test(Settings::class)
        ->assertOk()
        ->assertSee('Contact Information')
        ->assertSee('Social Media')
        ->assertSee('Manage Backups')
        ->fillForm([
            'contact_person' => 'Jane Doe',
            'phone' => '021 555 0199',
            'email' => 'jane@primetrees.co.za',
            'facebook_url' => 'https://facebook.com/primetrees-test',
            'linkedin_url' => 'https://linkedin.com/company/primetrees',
            'show_notification_bar' => false,
        ])
        ->call('save')
        ->assertHasNoFormErrors()
        ->assertNotified('Settings saved successfully');

    expect(Setting::get('contact_person'))->toBe('Jane Doe')
        ->and(Setting::get('phone'))->toBe('021 555 0199')
        ->and(Setting::get('email'))->toBe('jane@primetrees.co.za')
        ->and(Setting::get('facebook_url'))->toBe('https://facebook.com/primetrees-test')
        ->and(Setting::get('linkedin_url'))->toBe('https://linkedin.com/company/primetrees')
        ->and(Setting::get('show_notification_bar'))->toBeFalse();
});

test('inertia shares updated site settings', function () {
    Setting::set('contact_person', 'Alex Smith', 'contact');
    Setting::set('phone', '021 999 0000', 'contact');

    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('siteSettings.contact_person', 'Alex Smith')
            ->where('siteSettings.phone', '021 999 0000')
            ->has('siteSettings.facebook_url')
            ->has('siteSettings.show_notification_bar')
        );
});

test('filament backups page lists downloads and deletes backups', function () {
    Storage::fake('local');
    config()->set('backup.backup.name', 'PrimeTrees');
    config()->set('backup.backup.destination.disks', ['local']);

    $backupPath = 'PrimeTrees/2026-12-10-10-00-00.zip';
    Storage::disk('local')->put($backupPath, 'dummy-zip-content');

    $user = User::factory()->create();
    $this->actingAs($user);

    expect(BackupsStatsOverview::isDiscovered())->toBeFalse();

    Livewire::test(BackupsStatsOverview::class)
        ->assertOk()
        ->assertSee('Total Backups')
        ->assertSee('Storage Used')
        ->assertSee('Latest Backup')
        ->assertSee('Destination');

    $recordKey = base64_encode('local|'.$backupPath);

    Livewire::test(Backups::class)
        ->assertOk()
        ->assertSee('Site Settings')
        ->assertSee('Backup Archives')
        ->assertSee('Backup Scope')
        ->assertSee('Destination & Notifications')
        ->assertCanSeeTableRecords([$recordKey])
        ->callTableAction('download', $recordKey)
        ->assertFileDownloaded('2026-12-10-10-00-00.zip')
        ->callTableAction('delete', $recordKey)
        ->assertNotified('Backup deleted');

    expect(Storage::disk('local')->exists($backupPath))->toBeFalse();
});

test('filament backups page triggers spatie backup artisan commands', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    Artisan::shouldReceive('call')
        ->once()
        ->with('backup:run', ['--disable-notifications' => true, '--only-db' => true])
        ->andReturn(0);
    Artisan::shouldReceive('output')
        ->once()
        ->andReturn('Backup completed!');

    Livewire::test(Backups::class)
        ->callAction('createDbBackup')
        ->assertNotified('Backup completed successfully');
});
