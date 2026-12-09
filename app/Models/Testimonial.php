<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Spatie\Image\Enums\Fit;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

#[Fillable(['company', 'author', 'avatar', 'quote', 'preview_quote', 'is_featured', 'is_active', 'sort_order'])]
class Testimonial extends Model implements HasMedia
{
    use HasFactory;
    use InteractsWithMedia;

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'is_featured' => 'boolean',
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];

    /**
     * @var list<string>
     */
    protected $appends = ['avatar_url'];

    protected static function booted(): void
    {
        static::creating(function (Testimonial $testimonial): void {
            if ($testimonial->sort_order === null) {
                $testimonial->sort_order = ((int) static::query()->max('sort_order')) + 1;
            }
        });
    }

    public function scopeIsActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    public function scopeIsFeatured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }

    public function getAvatarUrlAttribute(): ?string
    {
        $mediaUrl = $this->getFirstMediaUrl('avatar', 'thumb')
            ?: $this->getFirstMediaUrl('avatar');

        if ($mediaUrl !== '') {
            return $mediaUrl;
        }

        return $this->avatar ?: null;
    }

    /**
     * Transform the testimonial for Inertia storefront props.
     *
     * @return array{id: int, company: string, author: string, avatar: ?string, quote: string, previewQuote: ?string, featured: bool}
     */
    public function toStorefrontArray(): array
    {
        return [
            'id' => $this->id,
            'company' => $this->company,
            'author' => $this->author,
            'avatar' => $this->avatar_url,
            'quote' => $this->quote,
            'previewQuote' => $this->preview_quote,
            'featured' => (bool) $this->is_featured,
        ];
    }

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('avatar')
            ->singleFile()
            ->useDisk('public');
    }

    public function registerMediaConversions(?Media $media = null): void
    {
        $this->addMediaConversion('thumb')
            ->fit(Fit::Crop, 160, 160)
            ->format('webp')
            ->quality(85);
    }
}
