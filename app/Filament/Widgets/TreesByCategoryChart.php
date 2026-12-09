<?php

namespace App\Filament\Widgets;

use App\Models\TreeCategory;
use Filament\Widgets\ChartWidget;
use Illuminate\Database\Eloquent\Builder;

class TreesByCategoryChart extends ChartWidget
{
    protected static ?int $sort = 2;

    protected ?string $heading = 'Active Trees by Category';

    protected ?string $description = 'Distribution of active tree species across nursery categories';

    protected ?string $maxHeight = '300px';

    /**
     * @return array<string, mixed>
     */
    protected function getData(): array
    {
        $categories = TreeCategory::query()
            ->withCount([
                'trees' => fn (Builder $query): Builder => $query->where('is_active', true),
            ])
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get()
            ->filter(fn (TreeCategory $category): bool => $category->trees_count > 0)
            ->values();

        $palette = [
            '#15803d',
            '#16a34a',
            '#22c55e',
            '#0d9488',
            '#0284c7',
            '#65a30d',
            '#ca8a04',
            '#d97706',
            '#059669',
            '#4f46e5',
        ];

        $colors = $categories
            ->keys()
            ->map(fn (int $index): string => $palette[$index % count($palette)])
            ->all();

        return [
            'datasets' => [
                [
                    'label' => 'Active Trees',
                    'data' => $categories->pluck('trees_count')->map(fn (mixed $count): int => (int) $count)->all(),
                    'backgroundColor' => $colors,
                ],
            ],
            'labels' => $categories->pluck('name')->all(),
        ];
    }

    protected function getType(): string
    {
        return 'doughnut';
    }
}
