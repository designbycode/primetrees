<?php

use Inertia\Testing\AssertableInertia as Assert;

test('home page renders successfully', function () {
    $this->get(route('home'))
        ->assertStatus(200)
        ->assertInertia(fn (Assert $page) => $page->component('home'));
});

test('about page renders successfully', function () {
    $this->get(route('about'))
        ->assertStatus(200)
        ->assertInertia(fn (Assert $page) => $page->component('about'));
});

test('testimonials page renders successfully', function () {
    $this->get(route('testimonials'))
        ->assertStatus(200)
        ->assertInertia(fn (Assert $page) => $page->component('testimonials'));
});

test('visit page renders successfully', function () {
    $this->get(route('visit'))
        ->assertStatus(200)
        ->assertInertia(fn (Assert $page) => $page->component('visit'));
});

test('privacy policy page renders successfully', function () {
    $this->get(route('privacy-policy'))
        ->assertStatus(200)
        ->assertInertia(fn (Assert $page) => $page->component('privacy-policy'));
});
