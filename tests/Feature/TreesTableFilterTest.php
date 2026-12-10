<?php

use App\Filament\Resources\Trees\Pages\ListTrees;
use App\Models\Tree;
use App\Models\TreeCategory;
use App\Models\User;
use Livewire\Livewire;

test('trees table filters by category and indigenous status', function () {
    $user = User::factory()->create();

    $evergreen = TreeCategory::create([
        'name' => 'Evergreen',
        'slug' => 'evergreen',
        'is_active' => true,
    ]);

    $deciduous = TreeCategory::create([
        'name' => 'Deciduous',
        'slug' => 'deciduous',
        'is_active' => true,
    ]);

    $indigenous = TreeCategory::create([
        'name' => 'Indigenous',
        'slug' => 'indigenous',
        'is_active' => true,
    ]);

    $yellowwood = Tree::create([
        'common_name' => 'Outeniqua Yellowwood',
        'botanical_name' => 'Afrocarpus falcatus',
        'slug' => 'outeniqua-yellowwood',
        'is_evergreen' => true,
        'is_indigenous' => true,
        'is_active' => true,
    ]);
    $yellowwood->categories()->attach([$evergreen->id, $indigenous->id]);

    $maple = Tree::create([
        'common_name' => 'Japanese Red Maple',
        'botanical_name' => 'Acer palmatum',
        'slug' => 'japanese-red-maple',
        'is_evergreen' => false,
        'is_indigenous' => false,
        'is_active' => true,
    ]);
    $maple->categories()->attach($deciduous->id);

    $this->actingAs($user);

    Livewire::test(ListTrees::class)
        ->assertCanSeeTableRecords([$yellowwood, $maple])
        ->filterTable('categories', [$evergreen->id])
        ->assertCanSeeTableRecords([$yellowwood])
        ->assertCanNotSeeTableRecords([$maple])
        ->resetTableFilters()
        ->filterTable('categories', [$indigenous->id])
        ->assertCanSeeTableRecords([$yellowwood])
        ->assertCanNotSeeTableRecords([$maple])
        ->resetTableFilters()
        ->filterTable('is_indigenous', true)
        ->assertCanSeeTableRecords([$yellowwood])
        ->assertCanNotSeeTableRecords([$maple]);
});
