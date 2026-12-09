<?php

namespace App\Filament\Widgets;

use App\Filament\Resources\TreeStocks\TreeStockResource;
use App\Models\TreeStock;
use Filament\Actions\Action;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget;
use Illuminate\Database\Eloquent\Builder;

class LowStockTreesWidget extends TableWidget
{
    protected static ?int $sort = 4;

    protected int|string|array $columnSpan = 'full';

    public function table(Table $table): Table
    {
        return $table
            ->heading('Low & Unavailable Stock')
            ->description('Stock lines with 15 or fewer units or marked unavailable')
            ->query(
                fn (): Builder => TreeStock::query()
                    ->with('tree')
                    ->where(function (Builder $query): void {
                        $query->where('quantity', '<=', 15)
                            ->orWhere('is_available', false);
                    })
                    ->orderBy('is_available')
                    ->orderBy('quantity')
            )
            ->columns([
                TextColumn::make('tree.common_name')
                    ->label('Tree')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('container_size')
                    ->label('Container Size')
                    ->badge()
                    ->sortable(),
                TextColumn::make('quantity')
                    ->label('Quantity')
                    ->numeric()
                    ->sortable()
                    ->color(fn (int $state): string => $state <= 0 ? 'danger' : ($state <= 15 ? 'warning' : 'gray')),
                TextColumn::make('price')
                    ->label('Price')
                    ->formatStateUsing(fn (mixed $state): string => $state !== null ? 'R '.number_format((float) $state, 2) : '—')
                    ->sortable(),
                IconColumn::make('is_available')
                    ->label('Available')
                    ->boolean()
                    ->sortable(),
            ])
            ->recordActions([
                Action::make('edit')
                    ->label('Edit Stock')
                    ->icon(Heroicon::OutlinedPencilSquare)
                    ->url(fn (TreeStock $record): string => TreeStockResource::getUrl('edit', ['record' => $record])),
            ])
            ->defaultPaginationPageOption(10);
    }
}
