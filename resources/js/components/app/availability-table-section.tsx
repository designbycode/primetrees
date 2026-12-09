import { Link } from "@inertiajs/react";
import { ArrowDown, ArrowUp, ArrowUpDown, Plus } from "lucide-react";
import { StockStatusBadge } from "@/components/app/stock-status-badge";
import { type AvailabilityStockRow } from "@/lib/availability-csv";
import { formatTreePrice } from "@/lib/tree-stock";
import { show as showTree } from "@/routes/trees";

export type AvailabilitySortKey =
    "tree" | "species" | "container_size" | "quantity" | "price";
export type AvailabilitySortDirection = "asc" | "desc" | null;

interface AvailabilityTableSectionProps {
    stocks: AvailabilityStockRow[];
    lastUpdatedLabel: string;
    sortKey: AvailabilitySortKey;
    sortDirection: AvailabilitySortDirection;
    onSort: (key: AvailabilitySortKey) => void;
    onAddToQuote: (stock: AvailabilityStockRow) => void;
}

export function AvailabilityTableSection({
    stocks,
    lastUpdatedLabel,
    sortKey,
    sortDirection,
    onSort,
    onAddToQuote,
}: AvailabilityTableSectionProps) {
    const renderSortIcon = (key: AvailabilitySortKey) => {
        if (sortKey !== key || !sortDirection) {
            return (
                <ArrowUpDown
                    className="size-3.5 opacity-50"
                    aria-hidden="true"
                />
            );
        }
        return sortDirection === "asc" ? (
            <ArrowUp className="size-3.5 text-nat-green" aria-hidden="true" />
        ) : (
            <ArrowDown className="size-3.5 text-nat-green" aria-hidden="true" />
        );
    };

    return (
        <div className="hidden md:block rounded-md border border-nat-line bg-nat-surface ">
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
                                onClick={() => onSort("tree")}
                                className="inline-flex items-center gap-1.5 font-semibold text-nat-muted hover:text-nat-dark"
                            >
                                <span>Tree (Common &amp; Botanical)</span>
                                {renderSortIcon("tree")}
                            </button>
                        </th>
                        <th scope="col">
                            <button
                                type="button"
                                onClick={() => onSort("species")}
                                className="inline-flex items-center gap-1.5 font-semibold text-nat-muted hover:text-nat-dark"
                            >
                                <span>Species Group</span>
                                {renderSortIcon("species")}
                            </button>
                        </th>
                        <th scope="col">
                            <button
                                type="button"
                                onClick={() => onSort("container_size")}
                                className="inline-flex items-center gap-1.5 font-semibold text-nat-muted hover:text-nat-dark"
                            >
                                <span>Container</span>
                                {renderSortIcon("container_size")}
                            </button>
                        </th>
                        <th scope="col">
                            <button
                                type="button"
                                onClick={() => onSort("quantity")}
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
                                onClick={() => onSort("price")}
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
                    {stocks.length === 0 ? (
                        <tr>
                            <td
                                colSpan={7}
                                className="py-12 text-center text-sm text-nat-muted"
                            >
                                No stock lines match your current filters.
                            </td>
                        </tr>
                    ) : (
                        stocks.map((stock) => (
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
                                    {formatTreePrice(stock.price)}
                                </td>
                                <td className="text-right print:hidden">
                                    <button
                                        type="button"
                                        onClick={() => onAddToQuote(stock)}
                                        className="inline-flex items-center gap-1 rounded-sm border border-nat-green px-3 py-1.5 text-xs font-semibold text-nat-green hover:bg-nat-green hover:text-nat-on-dark transition-colors min-h-[36px]"
                                    >
                                        <Plus
                                            className="size-3.5"
                                            aria-hidden="true"
                                        />
                                        <span>Add to quote</span>
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
