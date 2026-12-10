<?php

use App\Filament\Widgets\NurseryStatsOverview;
use App\Models\Species;
use App\Models\Tree;
use App\Models\TreeCategory;
use App\Models\TreeStock;
use App\Models\User;
use Livewire\Livewire;

test('admin dashboard renders nursery stats overview with model counts', function () {
    $user = User::factory()->create();

    $category = TreeCategory::create([
        'name' => 'Indigenous',
        'slug' => 'indigenous',
        'is_active' => true,
    ]);

    $species = Species::factory()->create([
        'name' => 'Yellowwood',
        'slug' => 'yellowwood',
    ]);

    $tree = Tree::create([
        'species_id' => $species->id,
        'common_name' => 'Outeniqua Yellowwood',
        'botanical_name' => 'Afrocarpus falcatus',
        'slug' => 'outeniqua-yellowwood',
        'is_indigenous' => true,
        'is_active' => true,
    ]);
    $tree->categories()->attach($category->id);

    TreeStock::create([
        'tree_id' => $tree->id,
        'container_size' => '500L',
        'quantity' => 250,
        'price' => 4500.00,
        'is_available' => true,
    ]);

    $this->actingAs($user);

    $this->get('/admin')
        ->assertStatus(200)
        ->assertSeeLivewire(NurseryStatsOverview::class);

    Livewire::test(NurseryStatsOverview::class)
        ->assertSee('Trees')
        ->assertSee('1 active · 1 indigenous')
        ->assertSee('Categories')
        ->assertSee('1 active categories')
        ->assertSee('Species')
        ->assertSee('Available Stock Units')
        ->assertSee('250')
        ->assertSee('Users');
});
