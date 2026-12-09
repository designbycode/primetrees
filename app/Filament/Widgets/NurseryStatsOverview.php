<?php

namespace App\Filament\Widgets;

use App\Models\Species;
use App\Models\Testimonial;
use App\Models\Tree;
use App\Models\TreeCategory;
use App\Models\TreeStock;
use App\Models\User;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;
use Illuminate\Database\Eloquent\Builder;

class NurseryStatsOverview extends StatsOverviewWidget
{
    protected static ?int $sort = 1;

    /**
     * @return array<int, Stat>
     */
    protected function getStats(): array
    {
        $totalTrees = Tree::query()->count();
        $activeTrees = Tree::query()->where('is_active', true)->count();
        $indigenousTrees = Tree::query()->where('is_indigenous', true)->count();

        $totalCategories = TreeCategory::query()->count();
        $activeCategories = TreeCategory::query()->where('is_active', true)->count();

        $totalSpecies = Species::query()->count();

        $availableUnits = (int) TreeStock::query()
            ->where('is_available', true)
            ->sum('quantity');
        $availableLines = TreeStock::query()
            ->where('is_available', true)
            ->where('quantity', '>', 0)
            ->count();
        $lowStockLines = TreeStock::query()
            ->where('is_available', true)
            ->where('quantity', '>', 0)
            ->where('quantity', '<=', 150)
            ->count();

        $lowStockAlertLines = TreeStock::query()
            ->where('is_available', true)
            ->where('quantity', '>', 0)
            ->where('quantity', '<=', 10)
            ->count();
        $unavailableLines = TreeStock::query()
            ->where(function (Builder $query): void {
                $query->where('is_available', false)
                    ->orWhere('quantity', '<=', 0);
            })
            ->count();
        $lowOrOutOfStockCount = $lowStockAlertLines + $unavailableLines;

        $inventoryValue = (float) TreeStock::query()
            ->where('is_available', true)
            ->where('quantity', '>', 0)
            ->selectRaw('COALESCE(SUM(quantity * price), 0) as total_value')
            ->value('total_value');

        $activeTestimonials = Testimonial::query()->isActive()->count();
        $featuredTestimonials = Testimonial::query()->isActive()->isFeatured()->count();
        $totalTestimonials = Testimonial::query()->count();

        $totalUsers = User::query()->count();

        return [
            Stat::make('Trees', number_format($totalTrees))
                ->description("{$activeTrees} active · {$indigenousTrees} indigenous")
                ->descriptionIcon('heroicon-m-check-circle')
                ->color('success'),

            Stat::make('Categories', number_format($totalCategories))
                ->description("{$activeCategories} active categories")
                ->descriptionIcon('heroicon-m-folder')
                ->color('primary'),

            Stat::make('Species', number_format($totalSpecies))
                ->description('Registered botanical species')
                ->descriptionIcon('heroicon-m-tag')
                ->color('info'),

            Stat::make('Available Stock Units', number_format($availableUnits))
                ->description("{$availableLines} active lines · {$lowStockLines} low stock")
                ->descriptionIcon('heroicon-m-cube')
                ->color($lowStockLines > 0 ? 'warning' : 'success'),

            Stat::make('Low / Out of Stock', number_format($lowOrOutOfStockCount))
                ->description("{$lowStockAlertLines} low (≤10) · {$unavailableLines} unavailable")
                ->descriptionIcon($lowOrOutOfStockCount > 0 ? 'heroicon-m-exclamation-triangle' : 'heroicon-m-check-badge')
                ->color($lowOrOutOfStockCount > 0 ? 'danger' : 'success'),

            Stat::make('Inventory Value', 'R '.number_format($inventoryValue, 0))
                ->description("{$availableLines} priced stock lines")
                ->descriptionIcon('heroicon-m-banknotes')
                ->color('success'),

            Stat::make('Testimonials', number_format($activeTestimonials))
                ->description("{$featuredTestimonials} featured · {$totalTestimonials} total")
                ->descriptionIcon('heroicon-m-chat-bubble-left-right')
                ->color('primary'),

            Stat::make('Users', number_format($totalUsers))
                ->description('Registered admin accounts')
                ->descriptionIcon('heroicon-m-users')
                ->color('gray'),
        ];
    }
}
