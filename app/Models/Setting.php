<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;
use Throwable;

class Setting extends Model
{
    public const CACHE_KEY = 'site_settings';

    /**
     * @var list<string>
     */
    protected $fillable = [
        'key',
        'value',
        'group',
    ];

    protected static function booted(): void
    {
        static::saved(function (): void {
            Cache::forget(self::CACHE_KEY);
        });

        static::deleted(function (): void {
            Cache::forget(self::CACHE_KEY);
        });
    }

    /**
     * Default site-wide settings matching the nursery profile.
     *
     * @return array<string, mixed>
     */
    public static function defaults(): array
    {
        return [
            'contact_person' => 'Bruce Stewart',
            'phone' => '021 300 5883',
            'email' => 'bruce@primetrees.co.za',
            'whatsapp' => '',
            'farm_name' => 'Mistico Equestrian Centre',
            'street_address' => 'R312, Suid-Agter-Paarl Rd',
            'city_postal' => 'Paarl, 7630, Western Cape',
            'weekday_hours' => 'Monday to Friday: 08:00 – 17:00',
            'weekend_hours' => 'Saturday & Sunday: Closed',
            'map_latitude' => '-33.7599571',
            'map_longitude' => '18.8092257',
            'facebook_url' => 'https://www.facebook.com/primetrees/',
            'instagram_url' => 'https://www.instagram.com/primetrees/',
            'youtube_url' => 'https://www.youtube.com/channel/UC7mM3h6d8v6W2k9M3h6d8v6',
            'linkedin_url' => '',
            'show_notification_bar' => true,
            'notification_bar_text' => '',
            'backup_notification_email' => 'bruce@primetrees.co.za',
        ];
    }

    public static function get(string $key, mixed $default = null): mixed
    {
        $settings = static::getSiteSettings();

        if (array_key_exists($key, $settings)) {
            return $settings[$key];
        }

        return $default;
    }

    public static function set(string $key, mixed $value, string $group = 'general'): void
    {
        $storedValue = is_bool($value) ? ($value ? '1' : '0') : ($value === null ? null : (string) $value);

        static::query()->updateOrCreate(
            ['key' => $key],
            [
                'value' => $storedValue,
                'group' => $group,
            ],
        );

        Cache::forget(self::CACHE_KEY);
    }

    /**
     * Retrieve all site settings merged with defaults, cached forever.
     *
     * @return array<string, mixed>
     */
    public static function getSiteSettings(): array
    {
        $defaults = static::defaults();

        try {
            $stored = Cache::rememberForever(self::CACHE_KEY, function (): array {
                return static::query()
                    ->pluck('value', 'key')
                    ->all();
            });
        } catch (Throwable) {
            return $defaults;
        }

        $merged = $defaults;

        foreach ($stored as $key => $value) {
            if (! array_key_exists($key, $defaults)) {
                $merged[$key] = $value;

                continue;
            }

            if (is_bool($defaults[$key])) {
                $merged[$key] = filter_var($value, FILTER_VALIDATE_BOOLEAN);

                continue;
            }

            $merged[$key] = $value ?? '';
        }

        return $merged;
    }
}
