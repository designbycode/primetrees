<?php

use App\Filament\Resources\TreeStocks\Pages\ListTreeStocks;
use App\Models\Tree;
use App\Models\TreeCategory;
use App\Models\TreeStock;
use App\Models\User;
use Livewire\Livewire;

test('tree stocks table allows inline editing of quantity, price, and active toggle', function () {
    $user = User::factory()->create();

    $category = TreeCategory::create([
        'name' => 'Evergreen',
        'slug' => 'evergreen',
        'is_active' => true,
    ]);

    $tree = Tree::create([
        'common_name' => 'Outeniqua Yellowwood',
        'slug' => 'outeniqua-yellowwood',
        'is_active' => true,
    ]);
    $tree->categories()->attach($category->id);

    $stock = TreeStock::create([
        'tree_id' => $tree->id,
        'container_size' => '500L',
        'quantity' => 50,
        'price' => 1200.00,
        'is_available' => true,
    ]);

    $this->actingAs($user);

    Livewire::test(ListTreeStocks::class)
        ->assertCanSeeTableRecords([$stock])
        ->call('updateTableColumnState', 'quantity', (string) $stock->getKey(), '120')
        ->call('updateTableColumnState', 'price', (string) $stock->getKey(), '1500.50')
        ->call('updateTableColumnState', 'is_available', (string) $stock->getKey(), false)
        ->assertHasNoErrors();

    $stock->refresh();

    expect($stock->quantity)->toBe(120)
        ->and((float) $stock->price)->toBe(1500.50)
        ->and($stock->is_available)->toBeFalse();
});
