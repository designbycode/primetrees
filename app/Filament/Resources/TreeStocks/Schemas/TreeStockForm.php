<?php

namespace App\Filament\Resources\TreeStocks\Schemas;

use App\Models\Tree;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Illuminate\Database\Eloquent\Builder;

class TreeStockForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Tree & Container')
                    ->description('Select the tree specimen and container volume (e.g. 100L, 500L, 2000L) for this stock line.')
                    ->columns(2)
                    ->schema([
                        Select::make('tree_id')
                            ->label('Tree')
                            ->relationship(
                                name: 'tree',
                                titleAttribute: 'common_name',
                                modifyQueryUsing: fn(Builder $query): Builder => $query->orderBy('common_name'),
                            )
                            ->getOptionLabelFromRecordUsing(
                                fn(Tree $record): string => $record->botanical_name
                                    ? "{$record->common_name} ({$record->botanical_name})"
                                    : $record->common_name,
                            )
                            ->required()
                            ->searchable(['common_name', 'botanical_name'])
                            ->preload(),
                        TextInput::make('container_size')
                            ->required(),
                    ]),

                Section::make('Inventory & Pricing')
                    ->description('Current quantity on hand, wholesale price in ZAR, and availability status shown on the Availability List.')
                    ->columns(3)
                    ->schema([
                        TextInput::make('quantity')
                            ->required()
                            ->numeric()
                            ->default(0),
                        TextInput::make('price')
                            ->numeric()
                            ->prefix('R'),
                        Toggle::make('is_available')
                            ->required()
                            ->default(true),
                    ]),
            ])->columns(1);
    }
}
