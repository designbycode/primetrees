<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Spatie\Image\Enums\Fit;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

#[Fillable(['name', 'slug', 'description', 'is_active', 'sort_order', 'meta_title', 'meta_description'])]
class TreeCategory extends Model implements HasMedia
{
    use HasFactory;
    use InteractsWithMedia;

    protected $casts = [
        'is_active' => 'boolean',
    ];

    protected $appends = ['image_urls'];

    protected static function booted(): void
    {
        static::creating(function (TreeCategory $category): void {
            if ($category->sort_order === null) {
                $category->sort_order = ((int) static::query()->max('sort_order')) + 1;
            }
        });
    }

    /**
     * @return mixed
     */
    public function scopeIsActive($query)
    {
        return $query->where('is_active', true);
    }

    public function getImageUrlsAttribute(): array
    {
        $media = $this->getMedia('images');

        if ($media->isEmpty()) {
            return [
                [
                    'original' => $this->getFirstMediaUrl('images'),
                    'thumb' => $this->getFirstMediaUrl('images', 'thumb'),
                    'card' => $this->getFirstMediaUrl('images', 'card'),
                    'large' => $this->getFirstMediaUrl('images', 'large'),
                ],
            ];
        }

        return $media->map(fn ($mediaItem) => [
            'original' => $mediaItem->getUrl(),
            'thumb' => $mediaItem->getUrl('thumb'),
            'card' => $mediaItem->getUrl('card'),
            'large' => $mediaItem->getUrl('large'),
        ])->toArray();
    }

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('images')
            ->useDisk('public')
            ->useFallbackUrl('/images/tree-placeholder.png')
            ->useFallbackPath(public_path('images/tree-placeholder.png'));
    }

    public function registerMediaConversions(?Media $media = null): void
    {
        $this->addMediaConversion('thumb')
            ->fit(Fit::Fill, 320, 320)
            ->background('ffffff')
            ->format('webp')
            ->quality(80);

        $this->addMediaConversion('card')
            ->fit(Fit::Fill, 640, 640)
            ->background('ffffff')
            ->format('webp')
            ->quality(85);

        $this->addMediaConversion('large')
            ->fit(Fit::Fill, 1024, 1024)
            ->background('ffffff')
            ->format('webp')
            ->quality(85);
    }

    public function trees(): BelongsToMany
    {
        return $this->belongsToMany(Tree::class, 'tree_tree_category')->withTimestamps();
    }
}
