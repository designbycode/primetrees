<?php

namespace App\Filament\Resources\TreeStocks\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\TextInputColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Table;

class TreeStocksTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('tree.common_name')
                    ->label('Tree')
                    ->sortable()
                    ->searchable(),
                TextColumn::make('container_size')
                    ->label('Container Size')
                    ->searchable(),
                TextInputColumn::make('quantity')
                    ->label('Quantity')
                    ->type('number')
                    ->rules(['required', 'integer', 'min:0'])
                    ->extraInputAttributes(['min' => '0', 'step' => '1'])
                    ->sortable(),
                TextInputColumn::make('price')
                    ->label('Price (R)')
                    ->type('number')
                    ->rules(['nullable', 'numeric', 'min:0'])
                    ->extraInputAttributes(['min' => '0', 'step' => '0.01'])
                    ->sortable(),
                ToggleColumn::make('is_available')
                    ->label('Active')
                    ->sortable(),
            ])
            ->filters([
                //
            ])
            ->recordActions([
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
