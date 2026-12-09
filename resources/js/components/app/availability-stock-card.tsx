import { Link } from "@inertiajs/react";
import { Plus } from "lucide-react";
import { StockStatusBadge } from "@/components/app/stock-status-badge";
import { type AvailabilityStockRow } from "@/lib/availability-csv";
import { formatTreePrice } from "@/lib/tree-stock";
import { show as showTree } from "@/routes/trees";

interface AvailabilityStockCardProps {
    stock: AvailabilityStockRow;
    onAddToQuote: (stock: AvailabilityStockRow) => void;
}

export function AvailabilityStockCard({
    stock,
    onAddToQuote,
}: AvailabilityStockCardProps) {
    return (
        <article className="rounded-md border border-nat-line bg-nat-surface p-4 space-y-3">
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
                        {formatTreePrice(stock.price)}
                    </dd>
                </div>
            </dl>

            <button
                type="button"
                onClick={() => onAddToQuote(stock)}
                className="nat-btn nat-btn--primary w-full text-sm py-2.5"
            >
                <Plus className="size-4" aria-hidden="true" />
                <span>Add to quote</span>
            </button>
        </article>
    );
}
