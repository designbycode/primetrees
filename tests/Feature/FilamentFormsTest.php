<?php

use App\Filament\Resources\Species\Pages\CreateSpecies;
use App\Filament\Resources\TreeCategories\Pages\CreateTreeCategory;
use App\Filament\Resources\Trees\Pages\CreateTree;
use App\Filament\Resources\TreeStocks\Pages\CreateTreeStock;
use App\Models\TreeCategory;
use App\Models\User;
use Livewire\Livewire;

test('all filament resource forms render section descriptions', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    Livewire::test(CreateTree::class)
        ->assertSee('Identity & Classification')
        ->assertSee('Descriptions & Gallery')
        ->assertSee('Horticultural Specifications')
        ->assertSee('Visibility & Attributes')
        ->assertSee('Search Engine Metadata');

    Livewire::test(CreateTreeCategory::class)
        ->assertSee('Category Details')
        ->assertSee('Category Imagery')
        ->assertSee('Visibility')
        ->assertFormFieldDoesNotExist('sort_order')
        ->fillForm([
            'name' => 'Flowering Trees',
            'slug' => 'flowering-trees',
            'is_active' => true,
        ])
        ->call('create')
        ->assertHasNoFormErrors();

    expect(TreeCategory::where('slug', 'flowering-trees')->value('sort_order'))
        ->toBe(1);

    Livewire::test(CreateSpecies::class)
        ->assertSee('Species Details');

    Livewire::test(CreateTreeStock::class)
        ->assertSee('Tree & Container')
        ->assertSee('Inventory & Pricing')
        ->assertFormFieldExists('tree_id');
});
