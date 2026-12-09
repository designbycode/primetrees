import { RotateCcw, Search } from "lucide-react";
import { LOW_STOCK_THRESHOLD } from "@/lib/tree-stock";

interface AvailabilityFilterBarProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
    selectedSpecies: string;
    onSpeciesChange: (value: string) => void;
    allSpecies: string[];
    selectedSize: string;
    onSizeChange: (value: string) => void;
    allSizes: string[];
    selectedAvailability: string;
    onAvailabilityChange: (value: string) => void;
    filteredCount: number;
    totalCount: number;
    isFiltersActive: boolean;
    onReset: () => void;
}

export function AvailabilityFilterBar({
    searchQuery,
    onSearchChange,
    selectedSpecies,
    onSpeciesChange,
    allSpecies,
    selectedSize,
    onSizeChange,
    allSizes,
    selectedAvailability,
    onAvailabilityChange,
    filteredCount,
    totalCount,
    isFiltersActive,
    onReset,
}: AvailabilityFilterBarProps) {
    return (
        <div className="mb-6 rounded-md border border-nat-line bg-nat-surface p-4 sm:p-5 print:hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                    <label
                        htmlFor="avail-search"
                        className="block text-xs font-semibold uppercase tracking-wider text-nat-muted mb-1.5"
                    >
                        Search species
                    </label>
                    <div className="relative">
                        <Search
                            className="size-4 text-nat-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                        />
                        <input
                            id="avail-search"
                            type="search"
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                            placeholder="Common or botanical..."
                            className="w-full h-11 rounded-sm border border-nat-line bg-nat-bg/50 pl-9 pr-3 text-sm text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                        />
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="avail-species"
                        className="block text-xs font-semibold uppercase tracking-wider text-nat-muted mb-1.5"
                    >
                        Category / Species
                    </label>
                    <select
                        id="avail-species"
                        value={selectedSpecies}
                        onChange={(e) => onSpeciesChange(e.target.value)}
                        className="w-full h-11 rounded-sm border border-nat-line bg-nat-bg/50 px-3 text-sm text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                    >
                        <option value="">All Species</option>
                        {allSpecies.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="avail-size"
                        className="block text-xs font-semibold uppercase tracking-wider text-nat-muted mb-1.5"
                    >
                        Container Size
                    </label>
                    <select
                        id="avail-size"
                        value={selectedSize}
                        onChange={(e) => onSizeChange(e.target.value)}
                        className="w-full h-11 rounded-sm border border-nat-line bg-nat-bg/50 px-3 text-sm text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                    >
                        <option value="">All Sizes</option>
                        {allSizes.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="avail-status"
                        className="block text-xs font-semibold uppercase tracking-wider text-nat-muted mb-1.5"
                    >
                        Stock Status
                    </label>
                    <select
                        id="avail-status"
                        value={selectedAvailability}
                        onChange={(e) => onAvailabilityChange(e.target.value)}
                        className="w-full h-11 rounded-sm border border-nat-line bg-nat-bg/50 px-3 text-sm text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                    >
                        <option value="all">All Statuses</option>
                        <option value="available">In Stock (Qty &gt; 0)</option>
                        <option value="low-stock">
                            Limited (Qty ≤ {LOW_STOCK_THRESHOLD})
                        </option>
                        <option value="out-of-stock">Sold Out</option>
                    </select>
                </div>
            </div>

            <div className="mt-4 pt-3 border-t border-nat-line flex flex-wrap items-center justify-between gap-3 text-xs text-nat-muted">
                <span className="nat-tabular">
                    Showing{" "}
                    <strong className="text-nat-dark">{filteredCount}</strong>{" "}
                    of {totalCount} stock lines
                </span>
                {isFiltersActive && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="inline-flex items-center gap-1.5 font-medium text-nat-green hover:underline"
                    >
                        <RotateCcw className="size-3.5" aria-hidden="true" />
                        <span>Reset filters</span>
                    </button>
                )}
            </div>
        </div>
    );
}
