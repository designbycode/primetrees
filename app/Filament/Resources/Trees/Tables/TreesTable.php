<?php

namespace App\Filament\Resources\Trees\Tables;

use App\Models\Tree;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\SpatieMediaLibraryImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Table;

class TreesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                SpatieMediaLibraryImageColumn::make('images')
                    ->collection('images')
                    ->stacked()
                    ->limit(3)
                    ->circular(),
                TextColumn::make('common_name')
                    ->label('Tree')
                    ->description(fn (Tree $record): ?string => $record->botanical_name)
                    ->searchable(['common_name', 'botanical_name'])
                    ->sortable(),
                TextColumn::make('categories.name')
                    ->label('Categories')
                    ->badge()
                    ->searchable(),
                TextColumn::make('species.name')
                    ->label('Species')
                    ->sortable()
                    ->searchable(),
                IconColumn::make('is_evergreen')
                    ->label('Evergreen')
                    ->boolean()
                    ->sortable(),
                IconColumn::make('is_indigenous')
                    ->label('Indigenous')
                    ->boolean()
                    ->sortable(),
                IconColumn::make('is_active')
                    ->label('Active')
                    ->boolean()
                    ->sortable(),
                TextColumn::make('mature_height')
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('mature_width')
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('growth_rate')
                    ->badge()
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('water_requirement')
                    ->badge()
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('frost_tolerance')
                    ->badge()
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('drought_tolerance')
                    ->badge()
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('flower_colour')
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('flowering_season')
                    ->toggleable(isToggledHiddenByDefault: true),
                IconColumn::make('is_featured')
                    ->label('Featured')
                    ->boolean()
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                SelectFilter::make('categories')
                    ->label('Categories')
                    ->relationship('categories', 'name')
                    ->multiple()
                    ->searchable()
                    ->preload(),
                SelectFilter::make('species_id')
                    ->label('Species')
                    ->relationship('species', 'name')
                    ->searchable()
                    ->preload(),
                TernaryFilter::make('is_active')
                    ->label('Active'),
                TernaryFilter::make('is_evergreen')
                    ->label('Evergreen'),
                TernaryFilter::make('is_indigenous')
                    ->label('Indigenous'),
                TernaryFilter::make('is_featured')
                    ->label('Featured'),
                SelectFilter::make('growth_rate')
                    ->label('Growth Rate')
                    ->options([
                        'slow' => 'Slow',
                        'medium' => 'Medium',
                        'fast' => 'Fast',
                    ]),
                SelectFilter::make('water_requirement')
                    ->label('Water Requirement')
                    ->options([
                        'low' => 'Low',
                        'medium' => 'Medium',
                        'high' => 'High',
                    ]),
                SelectFilter::make('frost_tolerance')
                    ->label('Frost Tolerance')
                    ->options([
                        'low' => 'Low',
                        'medium' => 'Medium',
                        'high' => 'High',
                    ]),
                SelectFilter::make('drought_tolerance')
                    ->label('Drought Tolerance')
                    ->options([
                        'low' => 'Low',
                        'medium' => 'Medium',
                        'high' => 'High',
                    ]),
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
