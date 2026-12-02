import { useMemo, useState } from "react";
import { Link } from "@inertiajs/react";
import {
    ArrowDown,
    ArrowUp,
    ArrowUpDown,
    FileDown,
    Plus,
    Printer,
    RotateCcw,
    Search,
} from "lucide-react";
import { toast } from "sonner";
import Wrapper from "@/components/app/wrapper";
import { PageHeader } from "@/components/app/page-header";
import { StockStatusBadge } from "@/components/app/stock-status-badge";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import { show as showTree } from "@/routes/trees";

interface Species {
    id: number;
    name: string;
    slug: string;
}

interface Tree {
    id: number;
    common_name: string;
    botanical_name: string;
    slug: string;
    mature_height?: string | null;
    species?: Species;
}

interface TreeStock {
    id: number;
    tree_id: number;
    container_size: string;
    quantity: number;
    price: string | null;
    is_available: boolean;
    updated_at?: string;
    tree: Tree;
}

interface AvailabilityListProps {
    stocks?: TreeStock[];
}

type SortKey = "tree" | "species" | "container_size" | "quantity" | "price";
type SortDirection = "asc" | "desc" | null;

export default function AvailabilityList({
    stocks = [],
}: AvailabilityListProps) {
    const { addItem, openQuoteDrawer } = useQuoteBasket();

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedSpecies, setSelectedSpecies] = useState("");
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedAvailability, setSelectedAvailability] = useState("all");

    const [sortKey, setSortKey] = useState<SortKey>("tree");
    const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

    const allSpecies = useMemo(() => {
        const set = new Set<string>();
        stocks.forEach((s) => {
            if (s.tree?.species?.name) {
                set.add(s.tree.species.name);
            }
        });
        return Array.from(set).sort();
    }, [stocks]);

    const allSizes = useMemo(() => {
        const set = new Set<string>();
        stocks.forEach((s) => {
            if (s.container_size) {
                set.add(s.container_size);
            }
        });
        return Array.from(set).sort((a, b) => {
            const numA = parseInt(a, 10);
            const numB = parseInt(b, 10);
            if (!isNaN(numA) && !isNaN(numB)) {
                return numA - numB;
            }
            return a.localeCompare(b);
        });
    }, [stocks]);

    const lastUpdatedLabel = useMemo(() => {
        const latest = stocks.reduce<number>((max, s) => {
            if (!s.updated_at) {
                return max;
            }
            const ts = Date.parse(s.updated_at);
            return isNaN(ts) ? max : Math.max(max, ts);
        }, 0);
        const date = latest > 0 ? new Date(latest) : new Date();
        return date.toLocaleDateString("en-ZA", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    }, [stocks]);

    const handleSort = (key: SortKey) => {
        if (sortKey === key) {
            setSortDirection((prev) =>
                prev === "asc" ? "desc" : prev === "desc" ? null : "asc",
            );
        } else {
            setSortKey(key);
            setSortDirection("asc");
        }
    };

    const handleResetFilters = () => {
        setSearchQuery("");
        setSelectedSpecies("");
        setSelectedSize("");
        setSelectedAvailability("all");
        setSortKey("tree");
        setSortDirection("asc");
    };

    const filteredStocks = useMemo(() => {
        const list = stocks.filter((stock) => {
            const q = searchQuery.trim().toLowerCase();
            if (q) {
                const matchCommon = stock.tree?.common_name
                    ?.toLowerCase()
                    .includes(q);
                const matchBotanical = stock.tree?.botanical_name
                    ?.toLowerCase()
                    .includes(q);
                const matchSpecies = stock.tree?.species?.name
                    ?.toLowerCase()
                    .includes(q);
                if (!matchCommon && !matchBotanical && !matchSpecies) {
                    return false;
                }
            }

            if (
                selectedSpecies &&
                stock.tree?.species?.name !== selectedSpecies
            ) {
                return false;
            }

            if (selectedSize && stock.container_size !== selectedSize) {
                return false;
            }

            if (selectedAvailability === "available") {
                if (!stock.is_available || stock.quantity <= 0) {
                    return false;
                }
            } else if (selectedAvailability === "low-stock") {
                if (
                    !stock.is_available ||
                    stock.quantity <= 0 ||
                    stock.quantity > 150
                ) {
                    return false;
                }
            } else if (selectedAvailability === "out-of-stock") {
                if (stock.is_available && stock.quantity > 0) {
                    return false;
                }
            }

            return true;
        });

        if (!sortDirection) {
            return list;
        }

        return [...list].sort((a, b) => {
            let cmp = 0;
            if (sortKey === "tree") {
                cmp = (a.tree?.common_name || "").localeCompare(
                    b.tree?.common_name || "",
                );
            } else if (sortKey === "species") {
                cmp = (a.tree?.species?.name || "").localeCompare(
                    b.tree?.species?.name || "",
                );
            } else if (sortKey === "container_size") {
                cmp = (a.container_size || "").localeCompare(
                    b.container_size || "",
                );
            } else if (sortKey === "quantity") {
                cmp = a.quantity - b.quantity;
            } else if (sortKey === "price") {
                cmp =
                    parseFloat(a.price || "0") - parseFloat(b.price || "0");
            }
            return sortDirection === "asc" ? cmp : -cmp;
        });
    }, [
        stocks,
        searchQuery,
        selectedSpecies,
        selectedSize,
        selectedAvailability,
        sortKey,
        sortDirection,
    ]);

    const handleDownloadCsv = () => {
        const headers = [
            "Common Name",
            "Botanical Name",
            "Species",
            "Container Size",
            "Quantity Available",
            "Status",
            "Wholesale Price (ZAR)",
        ];
        const rows = filteredStocks.map((s) => {
            const status =
                !s.is_available || s.quantity <= 0
                    ? "Sold out"
                    : s.quantity <= 150
                      ? "Limited"
                      : "In stock";
            return [
                `"${(s.tree?.common_name || "").replace(/"/g, '""')}"`,
                `"${(s.tree?.botanical_name || "").replace(/"/g, '""')}"`,
                `"${(s.tree?.species?.name || "").replace(/"/g, '""')}"`,
                `"${s.container_size}"`,
                s.quantity,
                status,
                s.price ? `R ${s.price}` : "POA",
            ].join(",");
        });

        const csv = [headers.join(","), ...rows].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `primetrees-availability-list.csv`;
        link.click();
        URL.revokeObjectURL(url);
        toast.success("Availability list downloaded as CSV.");
    };

    const handleAddRowToQuote = (stock: TreeStock) => {
        addItem({
            treeId: stock.tree_id,
            commonName: stock.tree?.common_name || "Tree",
            botanicalName: stock.tree?.botanical_name || "",
            slug: stock.tree?.slug || "",
            containerSize: stock.container_size,
            quantity: 1,
        });
    };

    const renderSortIcon = (key: SortKey) => {
        if (sortKey !== key || !sortDirection) {
            return <ArrowUpDown className="size-3.5 opacity-50" aria-hidden="true" />;
        }
        return sortDirection === "asc" ? (
            <ArrowUp className="size-3.5 text-nat-green" aria-hidden="true" />
        ) : (
            <ArrowDown className="size-3.5 text-nat-green" aria-hidden="true" />
        );
    };

    const isFiltersActive =
        searchQuery !== "" ||
        selectedSpecies !== "" ||
        selectedSize !== "" ||
        selectedAvailability !== "all";

    return (
        <Wrapper className="py-10 md:py-14">
            <PageHeader
                badgeText={`Live Wholesale Stock · Updated ${lastUpdatedLabel}`}
                title="Availability list"
                description="Current nursery stock volumes across our 100L to 2000L container range. Filter by species, container size, or stock status, and add items directly to your quote basket."
                actions={
                    <>
                        <button
                            type="button"
                            onClick={handleDownloadCsv}
                            className="nat-btn nat-btn--secondary"
                        >
                            <FileDown className="size-4" aria-hidden="true" />
                            <span>Download CSV</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="nat-btn nat-btn--secondary print:hidden"
                        >
                            <Printer className="size-4" aria-hidden="true" />
                            <span>Print / PDF</span>
                        </button>
                        <button
                            type="button"
                            onClick={openQuoteDrawer}
                            className="nat-btn nat-btn--primary print:hidden"
                        >
                            Request a quote
                        </button>
                    </>
                }
            />

            {/* Visible Filter Controls */}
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
                                onChange={(e) => setSearchQuery(e.target.value)}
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
                            onChange={(e) => setSelectedSpecies(e.target.value)}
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
                            onChange={(e) => setSelectedSize(e.target.value)}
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
                            onChange={(e) =>
                                setSelectedAvailability(e.target.value)
                            }
                            className="w-full h-11 rounded-sm border border-nat-line bg-nat-bg/50 px-3 text-sm text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                        >
                            <option value="all">All Statuses</option>
                            <option value="available">In Stock (Qty &gt; 0)</option>
                            <option value="low-stock">Limited (Qty ≤ 150)</option>
                            <option value="out-of-stock">Sold Out</option>
                        </select>
                    </div>
                </div>

                <div className="mt-4 pt-3 border-t border-nat-line flex flex-wrap items-center justify-between gap-3 text-xs text-nat-muted">
                    <span className="nat-tabular">
                        Showing <strong className="text-nat-dark">{filteredStocks.length}</strong>{" "}
                        of {stocks.length} stock lines
                    </span>
                    {isFiltersActive && (
                        <button
                            type="button"
                            onClick={handleResetFilters}
                            className="inline-flex items-center gap-1.5 font-medium text-nat-green hover:underline"
                        >
                            <RotateCcw className="size-3.5" aria-hidden="true" />
                            <span>Reset filters</span>
                        </button>
                    )}
                </div>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block rounded-md border border-nat-line bg-nat-surface max-h-[72vh] overflow-auto">
                <table className="cat-table">
                    <caption className="sr-only">
                        Prime Trees wholesale availability list as of{" "}
                        {lastUpdatedLabel}
                    </caption>
                    <thead>
                        <tr>
                            <th scope="col">
                                <button
                                    type="button"
                                    onClick={() => handleSort("tree")}
                                    className="inline-flex items-center gap-1.5 font-semibold text-nat-muted hover:text-nat-dark"
                                >
                                    <span>Tree (Common &amp; Botanical)</span>
                                    {renderSortIcon("tree")}
                                </button>
                            </th>
                            <th scope="col">
                                <button
                                    type="button"
                                    onClick={() => handleSort("species")}
                                    className="inline-flex items-center gap-1.5 font-semibold text-nat-muted hover:text-nat-dark"
                                >
                                    <span>Species Group</span>
                                    {renderSortIcon("species")}
                                </button>
                            </th>
                            <th scope="col">
                                <button
                                    type="button"
                                    onClick={() => handleSort("container_size")}
                                    className="inline-flex items-center gap-1.5 font-semibold text-nat-muted hover:text-nat-dark"
                                >
                                    <span>Container</span>
                                    {renderSortIcon("container_size")}
                                </button>
                            </th>
                            <th scope="col">
                                <button
                                    type="button"
                                    onClick={() => handleSort("quantity")}
                                    className="inline-flex items-center gap-1.5 font-semibold text-nat-muted hover:text-nat-dark"
                                >
                                    <span>Qty Available</span>
                                    {renderSortIcon("quantity")}
                                </button>
                            </th>
                            <th scope="col">Status</th>
                            <th scope="col">
                                <button
                                    type="button"
                                    onClick={() => handleSort("price")}
                                    className="inline-flex items-center gap-1.5 font-semibold text-nat-muted hover:text-nat-dark"
                                >
                                    <span>Wholesale</span>
                                    {renderSortIcon("price")}
                                </button>
                            </th>
                            <th scope="col" className="text-right print:hidden">
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStocks.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={7}
                                    className="py-12 text-center text-sm text-nat-muted"
                                >
                                    No stock lines match your current filters.
                                </td>
                            </tr>
                        ) : (
                            filteredStocks.map((stock) => (
                                <tr key={stock.id}>
                                    <td>
                                        <Link
                                            href={showTree.url({
                                                tree: stock.tree?.slug,
                                            })}
                                            className="font-serif-display text-base font-medium text-nat-dark hover:text-nat-green hover:underline block"
                                        >
                                            {stock.tree?.common_name}
                                        </Link>
                                        <span className="text-xs italic text-nat-muted">
                                            {stock.tree?.botanical_name}
                                        </span>
                                    </td>
                                    <td className="text-nat-muted">
                                        {stock.tree?.species?.name || "N/A"}
                                    </td>
                                    <td className="font-semibold text-nat-dark">
                                        {stock.container_size}
                                    </td>
                                    <td className="font-medium text-nat-ink">
                                        {stock.quantity.toLocaleString()}
                                    </td>
                                    <td>
                                        <StockStatusBadge
                                            isAvailable={stock.is_available}
                                            quantity={stock.quantity}
                                        />
                                    </td>
                                    <td className="font-medium text-nat-dark">
                                        {stock.price ? `R ${stock.price}` : "POA"}
                                    </td>
                                    <td className="text-right print:hidden">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleAddRowToQuote(stock)
                                            }
                                            className="inline-flex items-center gap-1 rounded-sm border border-nat-green px-3 py-1.5 text-xs font-semibold text-nat-green hover:bg-nat-green hover:text-nat-on-dark transition-colors min-h-[36px]"
                                        >
                                            <Plus className="size-3.5" aria-hidden="true" />
                                            <span>Add to quote</span>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="md:hidden space-y-3">
                {filteredStocks.length === 0 ? (
                    <div className="rounded-md border border-nat-line bg-nat-surface p-8 text-center text-sm text-nat-muted">
                        No stock lines match your current filters.
                    </div>
                ) : (
                    filteredStocks.map((stock) => (
                        <article
                            key={stock.id}
                            className="rounded-md border border-nat-line bg-nat-surface p-4 space-y-3"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <Link
                                        href={showTree.url({
                                            tree: stock.tree?.slug,
                                        })}
                                        className="font-serif-display text-lg font-semibold text-nat-dark"
                                    >
                                        {stock.tree?.common_name}
                                    </Link>
                                    <p className="text-xs italic text-nat-muted">
                                        {stock.tree?.botanical_name}
                                    </p>
                                </div>
                                <StockStatusBadge
                                    isAvailable={stock.is_available}
                                    quantity={stock.quantity}
                                />
                            </div>

                            <dl className="grid grid-cols-3 gap-2 pt-2 border-t border-nat-line text-xs nat-tabular">
                                <div>
                                    <dt className="text-nat-muted">Container</dt>
                                    <dd className="font-semibold text-nat-dark">
                                        {stock.container_size}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-nat-muted">Qty</dt>
                                    <dd className="font-semibold text-nat-dark">
                                        {stock.quantity.toLocaleString()}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-nat-muted">Price</dt>
                                    <dd className="font-semibold text-nat-dark">
                                        {stock.price ? `R ${stock.price}` : "POA"}
                                    </dd>
                                </div>
                            </dl>

                            <button
                                type="button"
                                onClick={() => handleAddRowToQuote(stock)}
                                className="nat-btn nat-btn--primary w-full text-sm py-2.5"
                            >
                                <Plus className="size-4" aria-hidden="true" />
                                <span>Add to quote</span>
                            </button>
                        </article>
                    ))
                )}
            </div>
        </Wrapper>
    );
}
