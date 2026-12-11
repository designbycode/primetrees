<?php

use App\Models\Tree;
use App\Models\TreeCategory;
use Inertia\Testing\AssertableInertia as Assert;

test('trees index page renders successfully and displays categories', function () {
    $category = TreeCategory::create([
        'name' => 'Deciduous',
        'slug' => 'deciduous',
        'is_active' => true,
    ]);

    $tree = Tree::create([
        'common_name' => 'American Elm',
        'slug' => 'american-elm',
        'is_active' => true,
    ]);
    $tree->categories()->attach($category->id);

    $response = $this->get(route('trees'));

    $response->assertStatus(200);
    $response->assertInertia(fn (Assert $page) => $page
        ->component('trees/index')
        ->has('treeCategories', 1)
        ->where('treeCategories.0.name', 'Deciduous')
        ->where('treeCategories.0.trees.0.common_name', 'American Elm')
    );
});

test('tree show page renders successfully for an active tree with multiple categories', function () {
    $deciduous = TreeCategory::create([
        'name' => 'Deciduous',
        'slug' => 'deciduous',
        'is_active' => true,
    ]);
    $flowering = TreeCategory::create([
        'name' => 'Flowering',
        'slug' => 'flowering',
        'is_active' => true,
    ]);

    $tree = Tree::create([
        'common_name' => 'American Elm',
        'slug' => 'american-elm',
        'description' => 'A classic deciduous shade tree.',
        'fun_fact' => 'Can live for over 200 years.',
        'is_active' => true,
    ]);
    $tree->categories()->attach([$deciduous->id, $flowering->id]);

    $response = $this->get(route('trees.show', ['tree' => $tree->slug]));

    $response->assertStatus(200);
    $response->assertInertia(fn (Assert $page) => $page
        ->component('trees/show')
        ->where('tree.common_name', 'American Elm')
        ->where('tree.slug', 'american-elm')
        ->where('tree.description', 'A classic deciduous shade tree.')
        ->where('tree.fun_fact', 'Can live for over 200 years.')
        ->has('tree.categories', 2)
    );
});

test('tree show page returns 404 for an inactive tree', function () {
    $category = TreeCategory::create([
        'name' => 'Deciduous',
        'slug' => 'deciduous',
        'is_active' => true,
    ]);

    $tree = Tree::create([
        'common_name' => 'American Elm',
        'slug' => 'american-elm',
        'is_active' => false,
    ]);
    $tree->categories()->attach($category->id);

    $response = $this->get(route('trees.show', ['tree' => $tree->slug]));

    $response->assertStatus(404);
});
