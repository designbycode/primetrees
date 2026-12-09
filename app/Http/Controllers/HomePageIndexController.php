<?php

namespace App\Http\Controllers;

use App\Models\Testimonial;
use App\Models\TreeCategory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class HomePageIndexController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(): Response
    {
        $categories = TreeCategory::query()
            ->with('media')
            ->withCount(['trees' => fn (Builder $query): Builder => $query->where('is_active', true)])
            ->isActive()
            ->orderBy('sort_order')
            ->get()
            ->map(function (TreeCategory $category): array {
                $count = (int) $category->trees_count;
                $image = $category->image_urls[0]['card']
                    ?? $category->image_urls[0]['original']
                    ?? '/images/tree-placeholder.png';

                return [
                    'name' => $category->name,
                    'slug' => $category->slug,
                    'subtitle' => $category->description ?: ($count.' '.Str::plural('specimen', $count).' available'),
                    'image' => $image,
                    'alt' => $category->name.' collection',
                ];
            })
            ->values();

        $testimonials = Testimonial::query()
            ->with('media')
            ->isActive()
            ->isFeatured()
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Testimonial $testimonial): array => $testimonial->toStorefrontArray())
            ->values();

        return Inertia::render('home', [
            'categories' => $categories,
            'testimonials' => $testimonials,
        ]);
    }
}
