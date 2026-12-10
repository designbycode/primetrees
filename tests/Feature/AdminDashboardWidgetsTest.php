<?php

use App\Filament\Widgets\DeveloperContactWidget;
use App\Filament\Widgets\LowStockTreesWidget;
use App\Filament\Widgets\StockByContainerChart;
use App\Filament\Widgets\TreesByCategoryChart;
use App\Models\Species;
use App\Models\Tree;
use App\Models\TreeCategory;
use App\Models\TreeStock;
use App\Models\User;
use Filament\Widgets\FilamentInfoWidget;
use Livewire\Livewire;

test('admin dashboard renders chart and low stock table widgets', function () {
    $user = User::factory()->create();

    $this->actingAs($user);

    $this->get('/admin')
        ->assertStatus(200)
        ->assertSeeLivewire(DeveloperContactWidget::class)
        ->assertDontSeeLivewire(FilamentInfoWidget::class)
        ->assertSee('designbycode')
        ->assertSee('claude@designbycode.co.za')
        ->assertSee('mw@designbycode.co.za')
        ->assertSeeLivewire(TreesByCategoryChart::class)
        ->assertSeeLivewire(StockByContainerChart::class)
        ->assertSeeLivewire(LowStockTreesWidget::class);
});

test('trees by category chart renders active trees grouped by category', function () {
    $user = User::factory()->create();

    $indigenous = TreeCategory::create([
        'name' => 'Indigenous',
        'slug' => 'indigenous',
        'is_active' => true,
        'sort_order' => 1,
    ]);

    $emptyCategory = TreeCategory::create([
        'name' => 'Empty Category',
        'slug' => 'empty-category',
        'is_active' => true,
        'sort_order' => 2,
    ]);

    $species = Species::factory()->create();

    $activeTree = Tree::create([
        'species_id' => $species->id,
        'common_name' => 'Outeniqua Yellowwood',
        'botanical_name' => 'Afrocarpus falcatus',
        'slug' => 'outeniqua-yellowwood',
        'is_active' => true,
    ]);
    $activeTree->categories()->attach($indigenous->id);

    $inactiveTree = Tree::create([
        'species_id' => $species->id,
        'common_name' => 'Inactive Tree',
        'botanical_name' => 'Ficus natalensis',
        'slug' => 'inactive-tree',
        'is_active' => false,
    ]);
    $inactiveTree->categories()->attach($emptyCategory->id);

    $this->actingAs($user);

    Livewire::test(TreesByCategoryChart::class)
        ->assertOk()
        ->assertSee('Active Trees by Category')
        ->assertSee('Indigenous')
        ->assertDontSee('Empty Category');
});

test('stock by container chart renders available stock grouped by container size', function () {
    $user = User::factory()->create();

    $category = TreeCategory::create([
        'name' => 'Indigenous',
        'slug' => 'indigenous',
        'is_active' => true,
    ]);

    $species = Species::factory()->create();

    $tree = Tree::create([
        'species_id' => $species->id,
        'common_name' => 'Fever Tree',
        'botanical_name' => 'Vachellia xanthophloea',
        'slug' => 'fever-tree',
        'is_active' => true,
    ]);
    $tree->categories()->attach($category->id);

    TreeStock::create([
        'tree_id' => $tree->id,
        'container_size' => '100L',
        'quantity' => 12,
        'price' => 1200.00,
        'is_available' => true,
    ]);

    TreeStock::create([
        'tree_id' => $tree->id,
        'container_size' => '500L',
        'quantity' => 30,
        'price' => 4500.00,
        'is_available' => true,
    ]);

    TreeStock::create([
        'tree_id' => $tree->id,
        'container_size' => '2000L',
        'quantity' => 5,
        'price' => 12000.00,
        'is_available' => false,
    ]);

    $this->actingAs($user);

    Livewire::test(StockByContainerChart::class)
        ->assertOk()
        ->assertSee('Available Stock by Container Size')
        ->assertSee('100L')
        ->assertSee('500L')
        ->assertDontSee('2000L');
});

test('low stock trees widget lists low quantity and unavailable stock records', function () {
    $user = User::factory()->create();

    $category = TreeCategory::create([
        'name' => 'Indigenous',
        'slug' => 'indigenous',
        'is_active' => true,
    ]);

    $species = Species::factory()->create();

    $tree = Tree::create([
        'species_id' => $species->id,
        'common_name' => 'Wild Olive',
        'botanical_name' => 'Olea europaea subsp. africana',
        'slug' => 'wild-olive',
        'is_active' => true,
    ]);
    $tree->categories()->attach($category->id);

    $lowStock = TreeStock::create([
        'tree_id' => $tree->id,
        'container_size' => '100L',
        'quantity' => 10,
        'price' => 950.00,
        'is_available' => true,
    ]);

    $unavailableStock = TreeStock::create([
        'tree_id' => $tree->id,
        'container_size' => '200L',
        'quantity' => 40,
        'price' => 1850.00,
        'is_available' => false,
    ]);

    $healthyStock = TreeStock::create([
        'tree_id' => $tree->id,
        'container_size' => '500L',
        'quantity' => 50,
        'price' => 4200.00,
        'is_available' => true,
    ]);

    $this->actingAs($user);

    Livewire::test(LowStockTreesWidget::class)
        ->assertOk()
        ->assertSee('Low & Unavailable Stock')
        ->assertCanSeeTableRecords([$lowStock, $unavailableStock])
        ->assertCanNotSeeTableRecords([$healthyStock]);
});
