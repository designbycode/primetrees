<?php

namespace App\Models;

use Database\Factories\SpeciesFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Spatie\Image\Enums\Fit;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

#[Fillable(['name', 'slug'])]
class Species extends Model implements HasMedia
{
    /** @use HasFactory<SpeciesFactory> */
    use HasFactory;

    use InteractsWithMedia;

    /**
     * @var list<string>
     */
    protected $appends = ['image_url'];

    public function getImageUrlAttribute(): string
    {
        return $this->getFirstMediaUrl('images', 'card')
            ?: $this->getFirstMediaUrl('images')
            ?: '/images/tree-placeholder.png';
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
            ->fit(Fit::Crop, 320, 180)
            ->format('webp')
            ->quality(80);

        $this->addMediaConversion('card')
            ->fit(Fit::Crop, 640, 480)
            ->format('webp')
            ->quality(85);
    }

    public function trees(): HasMany
    {
        return $this->hasMany(Tree::class);
    }
}
