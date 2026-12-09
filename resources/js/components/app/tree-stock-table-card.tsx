import { Plus } from "lucide-react";
import { StockStatusBadge } from "@/components/app/stock-status-badge";
import { formatTreePrice, type TreeStock } from "@/lib/tree-stock";

interface TreeStockTableCardProps {
    stock: TreeStock[];
    onAddToBasket: (containerSize: string) => void;
    onOpenQuoteDrawer: () => void;
}

export function TreeStockTableCard({
    stock,
    onAddToBasket,
    onOpenQuoteDrawer,
}: TreeStockTableCardProps) {
    return (
        <section aria-labelledby="stock-heading">
            <div className="flex items-center justify-between mb-3">
                <h2
                    id="stock-heading"
                    className="font-serif-display text-xl font-semibold text-nat-dark"
                >
                    Container sizes &amp; stock
                </h2>
                <button
                    type="button"
                    onClick={onOpenQuoteDrawer}
                    className="text-xs font-semibold text-nat-green hover:underline"
                >
                    View quote basket
                </button>
            </div>

            {stock.length > 0 ? (
                <div className="rounded-md border border-nat-line bg-nat-surface overflow-hidden">
                    <table className="cat-table">
                        <thead>
                            <tr>
                                <th scope="col">Container</th>
                                <th scope="col">Qty</th>
                                <th scope="col">Status</th>
                                <th scope="col">Wholesale</th>
                                <th scope="col" className="text-right">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {stock.map((s) => (
                                <tr key={s.id}>
                                    <td className="font-semibold text-nat-dark">
                                        {s.container_size}
                                    </td>
                                    <td>{s.quantity.toLocaleString()}</td>
                                    <td>
                                        <StockStatusBadge
                                            isAvailable={s.is_available}
                                            quantity={s.quantity}
                                        />
                                    </td>
                                    <td>{formatTreePrice(s.price)}</td>
                                    <td className="text-right">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onAddToBasket(s.container_size)
                                            }
                                            className="inline-flex items-center gap-1 rounded-sm border border-nat-green px-2.5 py-1.5 text-xs font-semibold text-nat-green hover:bg-nat-green hover:text-nat-on-dark transition-colors"
                                        >
                                            <Plus
                                                className="size-3.5"
                                                aria-hidden="true"
                                            />
                                            <span>Add</span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="rounded-md border border-nat-line bg-nat-surface p-4 text-sm text-nat-muted">
                    Stock sizes are available on request. Contact our sales team
                    below.
                </div>
            )}
        </section>
    );
}
