<?php

namespace App\Filament\Widgets;

use App\Models\TreeStock;
use Filament\Widgets\ChartWidget;

class StockByContainerChart extends ChartWidget
{
    protected static ?int $sort = 3;

    protected ?string $heading = 'Available Stock by Container Size';

    protected ?string $description = 'Total available units grouped by container volume';

    protected ?string $maxHeight = '300px';

    /**
     * @return array<string, mixed>
     */
    protected function getData(): array
    {
        $stockByContainer = TreeStock::query()
            ->where('is_available', true)
            ->where('quantity', '>', 0)
            ->selectRaw('container_size, SUM(quantity) as total_quantity')
            ->groupBy('container_size')
            ->get()
            ->sortBy('container_size', SORT_NATURAL | SORT_FLAG_CASE)
            ->values();

        return [
            'datasets' => [
                [
                    'label' => 'Available Units',
                    'data' => $stockByContainer
                        ->pluck('total_quantity')
                        ->map(fn (mixed $quantity): int => (int) $quantity)
                        ->all(),
                    'backgroundColor' => 'rgba(22, 163, 74, 0.8)',
                    'borderColor' => '#15803d',
                    'borderWidth' => 1,
                ],
            ],
            'labels' => $stockByContainer->pluck('container_size')->all(),
        ];
    }

    protected function getType(): string
    {
        return 'bar';
    }
}
