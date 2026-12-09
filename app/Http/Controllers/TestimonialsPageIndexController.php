<?php

namespace App\Http\Controllers;

use App\Models\Testimonial;
use Inertia\Inertia;
use Inertia\Response;

class TestimonialsPageIndexController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(): Response
    {
        $testimonials = Testimonial::query()
            ->with('media')
            ->isActive()
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Testimonial $testimonial): array => $testimonial->toStorefrontArray())
            ->values();

        return Inertia::render('testimonials', [
            'testimonials' => $testimonials,
        ]);
    }
}
