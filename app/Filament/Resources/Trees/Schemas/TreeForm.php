<?php

namespace App\Filament\Resources\Trees\Schemas;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\SpatieMediaLibraryFileUpload;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Illuminate\Support\Str;

class TreeForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Identity & Classification')
                    ->description('Core naming, URL slug, and category or species classification used across the catalogue.')
                    ->columns(1)
                    ->schema([
                        Select::make('categories')
                            ->label('Categories')
                            ->relationship('categories', 'name')
                            ->multiple()
                            ->required()
                            ->searchable()
                            ->preload(),
                        Select::make('species_id')
                            ->relationship('species', 'name')
                            ->searchable()
                            ->preload(),
                        TextInput::make('common_name')
                            ->required()
                            ->live(onBlur: true)
                            ->afterStateUpdated(fn (Set $set, ?string $state) => $set('slug', Str::slug($state))),
                        TextInput::make('botanical_name'),
                        TextInput::make('slug')
                            ->required()
                            ->columnSpanFull(),
                    ]),

                Section::make('Descriptions & Gallery')
                    ->description('Summary copy, detailed nursery notes, and specimen photographs shown on the tree page.')
                    ->schema([
                        Textarea::make('short_description')
                            ->columnSpanFull(),
                        Textarea::make('description')
                            ->columnSpanFull(),
                        Textarea::make('fun_fact')
                            ->label('Fun Fact')
                            ->rows(2)
                            ->columnSpanFull(),
                        SpatieMediaLibraryFileUpload::make('images')
                            ->collection('images')
                            ->multiple()
                            ->reorderable()
                            ->appendFiles()
                            ->panelLayout('grid')
                            ->columnSpanFull(),
                    ]),

                Section::make('Horticultural Specifications')
                    ->description('Mature size, growth rate, climate tolerances, and flowering characteristics for trade buyers.')
                    ->columns(2)
                    ->schema([
                        TextInput::make('mature_height'),
                        TextInput::make('mature_width'),
                        Select::make('growth_rate')
                            ->options(['slow' => 'Slow', 'medium' => 'Medium', 'fast' => 'Fast']),
                        Select::make('water_requirement')
                            ->options(['low' => 'Low', 'medium' => 'Medium', 'high' => 'High']),
                        Select::make('frost_tolerance')
                            ->options(['low' => 'Low', 'medium' => 'Medium', 'high' => 'High']),
                        Select::make('drought_tolerance')
                            ->options(['low' => 'Low', 'medium' => 'Medium', 'high' => 'High']),
                        TextInput::make('flower_colour'),
                        TextInput::make('flowering_season'),
                    ]),

                Section::make('Visibility & Attributes')
                    ->description('Control foliage traits, featured status, and whether this tree is published on the website.')
                    ->columns(2)
                    ->schema([
                        Toggle::make('is_evergreen')
                            ->required(),
                        Toggle::make('is_indigenous')
                            ->required(),
                        Toggle::make('is_featured')
                            ->required(),
                        Toggle::make('is_active')
                            ->required(),
                    ]),

                Section::make('Search Engine Metadata')
                    ->description('Optional SEO title and meta description for search engine results.')
                    ->collapsed()
                    ->schema([
                        TextInput::make('meta_title'),
                        Textarea::make('meta_description')
                            ->columnSpanFull(),
                    ]),
            ])->columns(1);
    }
}
