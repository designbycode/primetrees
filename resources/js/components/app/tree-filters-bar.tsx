import { Search, X } from "lucide-react";
import { type TreeCategory } from "@/lib/tree-stock";

interface TreeFiltersBarProps {
    treeCategories: TreeCategory[];
    selectedCategoryId: number | "all";
    onSelectCategory: (id: number | "all") => void;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    isIndigenousFilter: boolean;
    onToggleIndigenous: () => void;
    isEvergreenFilter: boolean;
    onToggleEvergreen: () => void;
    resultCount: number;
    activeCategoryDescription?: string | null;
}

export function TreeFiltersBar({
    treeCategories,
    selectedCategoryId,
    onSelectCategory,
    searchQuery,
    onSearchChange,
    isIndigenousFilter,
    onToggleIndigenous,
    isEvergreenFilter,
    onToggleEvergreen,
    resultCount,
    activeCategoryDescription,
}: TreeFiltersBarProps) {
    return (
        <div className="mb-8 space-y-4">
            <div
                role="tablist"
                aria-label="Tree categories"
                className="flex flex-wrap gap-2 border-b border-nat-line pb-4"
            >
                <button
                    type="button"
                    role="tab"
                    aria-selected={selectedCategoryId === "all"}
                    onClick={() => onSelectCategory("all")}
                    className={`px-4 py-2.5 rounded-sm text-sm font-medium transition-colors min-h-[44px] ${
                        selectedCategoryId === "all"
                            ? "bg-nat-green text-nat-on-dark"
                            : "bg-nat-surface text-nat-ink border border-nat-line hover:bg-nat-surface-alt"
                    }`}
                >
                    All Categories
                </button>

                {treeCategories.map((cat) => {
                    const isSelected = selectedCategoryId === cat.id;
                    return (
                        <button
                            key={cat.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => onSelectCategory(cat.id)}
                            className={`px-4 py-2.5 rounded-sm text-sm font-medium transition-colors min-h-[44px] ${
                                isSelected
                                    ? "bg-nat-green text-nat-on-dark"
                                    : "bg-nat-surface text-nat-ink border border-nat-line hover:bg-nat-surface-alt"
                            }`}
                        >
                            {cat.name}
                        </button>
                    );
                })}
            </div>

            <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                    <Search
                        className="size-4 text-nat-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                    />
                    <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search common or botanical name..."
                        aria-label="Search trees by common or botanical name"
                        className="w-full h-11 rounded-sm border border-nat-line bg-nat-surface pl-10 pr-9 text-base text-nat-ink placeholder:text-nat-muted focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => onSearchChange("")}
                            aria-label="Clear search"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-nat-muted hover:text-nat-ink"
                        >
                            <X className="size-4" />
                        </button>
                    )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        aria-pressed={isIndigenousFilter}
                        onClick={onToggleIndigenous}
                        className={`px-3.5 py-2 rounded-sm text-sm font-medium border transition-colors min-h-[44px] ${
                            isIndigenousFilter
                                ? "bg-nat-green-soft border-nat-green text-nat-green-deep"
                                : "bg-nat-surface border-nat-line text-nat-ink hover:bg-nat-surface-alt"
                        }`}
                    >
                        Indigenous only
                    </button>

                    <button
                        type="button"
                        aria-pressed={isEvergreenFilter}
                        onClick={onToggleEvergreen}
                        className={`px-3.5 py-2 rounded-sm text-sm font-medium border transition-colors min-h-[44px] ${
                            isEvergreenFilter
                                ? "bg-nat-green-soft border-nat-green text-nat-green-deep"
                                : "bg-nat-surface border-nat-line text-nat-ink hover:bg-nat-surface-alt"
                        }`}
                    >
                        Evergreen only
                    </button>

                    <span className="text-sm text-nat-muted nat-tabular ml-1">
                        {resultCount} species
                    </span>
                </div>
            </div>

            {activeCategoryDescription && (
                <p className="text-sm text-nat-muted max-w-3xl">
                    {activeCategoryDescription}
                </p>
            )}
        </div>
    );
}
