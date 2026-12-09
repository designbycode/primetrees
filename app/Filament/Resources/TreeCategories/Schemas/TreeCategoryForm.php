<?php

namespace App\Filament\Resources\TreeCategories\Schemas;

use Filament\Forms\Components\SpatieMediaLibraryFileUpload;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Illuminate\Support\Str;

class TreeCategoryForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Category Details')
                    ->description('Name, URL slug, and overview copy displayed on the Trees Directory category tabs.')
                    ->columns(2)
                    ->schema([
                        TextInput::make('name')
                            ->required()
                            ->live(onBlur: true)
                            ->afterStateUpdated(fn (Set $set, ?string $state) => $set('slug', Str::slug($state))),
                        TextInput::make('slug')
                            ->required(),
                        Textarea::make('description')
                            ->columnSpanFull(),
                    ]),

                Section::make('Category Imagery')
                    ->description('Representative photographs used for this category across the storefront.')
                    ->schema([
                        SpatieMediaLibraryFileUpload::make('images')
                            ->collection('images')
                            ->image()
                            ->imageEditor()
                            ->imageEditorAspectRatios(['1:1'])
                            ->multiple()
                            ->reorderable()
                            ->appendFiles()
                            ->panelLayout('grid')
                            ->columnSpanFull(),
                    ]),

                Section::make('Search Engine Metadata')
                    ->description('Optional SEO title and meta description for search engine results.')
                    ->collapsed(false)
                    ->schema([
                        TextInput::make('meta_title'),
                        Textarea::make('meta_description')
                            ->columnSpanFull(),
                    ]),

                Section::make('Visibility')
                    ->description('Control whether this category is published in the directory. Display order is auto-assigned and can be reordered from the table.')
                    ->schema([
                        Toggle::make('is_active')
                            ->required(),
                    ]),

            ])->columns(1);
    }
}
