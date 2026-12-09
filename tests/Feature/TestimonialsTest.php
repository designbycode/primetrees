<?php

use App\Filament\Resources\Testimonials\Pages\CreateTestimonial;
use App\Filament\Resources\Testimonials\Pages\EditTestimonial;
use App\Filament\Resources\Testimonials\Pages\ListTestimonials;
use App\Models\Testimonial;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;
use Livewire\Livewire;

test('home page loads featured active testimonials from database', function () {
    Testimonial::factory()->featured()->create([
        'company' => 'Second Featured',
        'sort_order' => 2,
    ]);
    Testimonial::factory()->featured()->create([
        'company' => 'First Featured',
        'sort_order' => 1,
    ]);
    Testimonial::factory()->create([
        'company' => 'Not Featured',
        'is_featured' => false,
        'is_active' => true,
        'sort_order' => 3,
    ]);
    Testimonial::factory()->featured()->inactive()->create([
        'company' => 'Inactive Featured',
        'sort_order' => 4,
    ]);

    $this->get(route('home'))
        ->assertStatus(200)
        ->assertInertia(fn (Assert $page) => $page
            ->component('home')
            ->has('testimonials', 2)
            ->where('testimonials.0.company', 'First Featured')
            ->where('testimonials.1.company', 'Second Featured')
        );
});

test('testimonials page loads all active testimonials from database in sort order', function () {
    Testimonial::factory()->create([
        'company' => 'Later Client',
        'sort_order' => 2,
    ]);
    Testimonial::factory()->featured()->create([
        'company' => 'Earlier Client',
        'sort_order' => 1,
    ]);
    Testimonial::factory()->inactive()->create([
        'company' => 'Hidden Client',
        'sort_order' => 0,
    ]);

    $this->get(route('testimonials'))
        ->assertStatus(200)
        ->assertInertia(fn (Assert $page) => $page
            ->component('testimonials')
            ->has('testimonials', 2)
            ->where('testimonials.0.company', 'Earlier Client')
            ->where('testimonials.1.company', 'Later Client')
        );
});

test('filament testimonial resource can list, create, and edit testimonials', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    Livewire::test(CreateTestimonial::class)
        ->assertSee('Client & Attribution')
        ->assertSee('Testimonial Copy')
        ->assertSee('Visibility & Placement')
        ->fillForm([
            'company' => 'Winelands Landscapes',
            'author' => 'Pieter Botha',
            'quote' => 'Consistent specimen quality and reliable delivery across every phase.',
            'preview_quote' => 'Consistent specimen quality and reliable delivery.',
            'is_active' => true,
            'is_featured' => true,
        ])
        ->call('create')
        ->assertHasNoFormErrors();

    $testimonial = Testimonial::where('company', 'Winelands Landscapes')->first();

    expect($testimonial)->not->toBeNull()
        ->and($testimonial->sort_order)->toBe(1)
        ->and($testimonial->is_featured)->toBeTrue();

    Livewire::test(ListTestimonials::class)
        ->assertCanSeeTableRecords([$testimonial]);

    Livewire::test(EditTestimonial::class, ['record' => $testimonial->getRouteKey()])
        ->fillForm([
            'author' => 'Pieter J. Botha',
        ])
        ->call('save')
        ->assertHasNoFormErrors();

    expect($testimonial->fresh()->author)->toBe('Pieter J. Botha');
});
