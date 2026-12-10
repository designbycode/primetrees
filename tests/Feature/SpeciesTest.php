<?php

use App\Filament\Resources\Species\Pages\CreateSpecies;
use App\Filament\Resources\Species\SpeciesResource;
use App\Filament\Resources\Trees\TreeResource;
use App\Models\Species;
use App\Models\Tree;
use App\Models\TreeCategory;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;
use Livewire\Livewire;

use function Pest\Laravel\actingAs;

test('a tree belongs to a species', function () {
    $category = TreeCategory::create([
        'name' => 'Deciduous',
        'slug' => 'deciduous',
        'is_active' => true,
    ]);

    $species = Species::factory()->create([
        'name' => 'American Elm',
        'slug' => 'american-elm',
    ]);

    $tree = Tree::create([
        'species_id' => $species->id,
        'common_name' => 'Elm',
        'slug' => 'elm',
        'is_active' => true,
    ]);
    $tree->categories()->attach($category->id);

    expect($tree->species->id)->toBe($species->id);
    expect($species->trees->first()->id)->toBe($tree->id);
});

test('species filament resource can list species', function () {
    $user = User::factory()->create();

    $species = Species::factory()->create([
        'name' => 'American Elm',
        'slug' => 'american-elm',
    ]);

    actingAs($user)
        ->get(SpeciesResource::getUrl('index'))
        ->assertSuccessful();
});

test('tree filament resource can list trees with species column', function () {
    $user = User::factory()->create();

    $category = TreeCategory::create([
        'name' => 'Deciduous',
        'slug' => 'deciduous',
        'is_active' => true,
    ]);

    $species = Species::factory()->create([
        'name' => 'American Elm',
        'slug' => 'american-elm',
    ]);

    $tree = Tree::create([
        'species_id' => $species->id,
        'common_name' => 'Elm',
        'slug' => 'elm',
        'is_active' => true,
    ]);
    $tree->categories()->attach($category->id);

    actingAs($user)
        ->get(TreeResource::getUrl('index'))
        ->assertSuccessful();
});

test('species filament form includes image upload field', function () {
    $user = User::factory()->create();
    actingAs($user);

    Livewire::test(CreateSpecies::class)
        ->assertSee('Species Details')
        ->assertSee('Species Imagery')
        ->assertFormFieldExists('images');
});

test('home page loads categories data from tree category model', function () {
    $category = TreeCategory::create([
        'name' => 'Indigenous Trees',
        'slug' => 'indigenous-trees',
        'description' => 'Native South African trees suitable for local landscapes.',
        'is_active' => true,
        'sort_order' => 1,
    ]);

    TreeCategory::create([
        'name' => 'Hidden Category',
        'slug' => 'hidden-category',
        'is_active' => false,
        'sort_order' => 2,
    ]);

    $this->get(route('home'))
        ->assertStatus(200)
        ->assertInertia(fn (Assert $page) => $page
            ->component('home')
            ->has('categories', 1)
            ->where('categories.0.name', $category->name)
            ->where('categories.0.slug', $category->slug)
            ->where('categories.0.subtitle', $category->description)
        );
});
