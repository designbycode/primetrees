import { Link } from "@inertiajs/react";
import { Plus } from "lucide-react";
import { StockStatusBadge } from "@/components/app/stock-status-badge";
import { TREE_PLACEHOLDER_IMAGE, type Tree } from "@/lib/tree-stock";
import { show } from "@/routes/trees";

interface TreeCardProps {
    tree: Tree;
    onAddToQuote: (tree: Tree) => void;
}

export function TreeCard({ tree, onAddToQuote }: TreeCardProps) {
    const imageUrl =
        tree.image_urls?.[0]?.card ||
        tree.image_urls?.[0]?.original ||
        TREE_PLACEHOLDER_IMAGE;

    const totalStock = (tree.stock || []).reduce(
        (sum, s) => sum + (s.is_available ? s.quantity : 0),
        0,
    );
    const sizes = (tree.stock || [])
        .map((s) => s.container_size)
        .filter(Boolean);

    return (
        <article className="group flex flex-col justify-between rounded-md border border-nat-line bg-nat-surface overflow-hidden hover:border-nat-green transition-colors shadow-[0_2px_12px_rgba(20,37,28,0.04)]">
            <div>
                <Link
                    href={show.url({ tree: tree.slug })}
                    className="block aspect-[4/3] w-full overflow-hidden bg-nat-surface-alt"
                >
                    <img
                        src={imageUrl}
                        alt={`${tree.common_name} (${tree.botanical_name})`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                </Link>

                <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <Link
                                href={show.url({ tree: tree.slug })}
                                className="font-serif-display text-xl font-semibold text-nat-dark hover:text-nat-green transition-colors block"
                            >
                                {tree.common_name}
                            </Link>
                            <p className="text-sm italic text-nat-muted truncate">
                                {tree.botanical_name}
                            </p>
                        </div>

                        <StockStatusBadge
                            isAvailable={totalStock > 0}
                            quantity={totalStock}
                        />
                    </div>

                    <dl className="mt-4 pt-4 border-t border-nat-line grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                        <div>
                            <dt className="text-nat-muted">Containers</dt>
                            <dd className="font-medium text-nat-ink nat-tabular truncate">
                                {sizes.length > 0 ? sizes.join(", ") : "Enquire"}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-nat-muted">Mature Height</dt>
                            <dd className="font-medium text-nat-ink nat-tabular">
                                {tree.mature_height || "N/A"}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-nat-muted">Foliage</dt>
                            <dd className="font-medium text-nat-ink">
                                {tree.is_evergreen ? "Evergreen" : "Deciduous"}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-nat-muted">Available Qty</dt>
                            <dd className="font-medium text-nat-ink nat-tabular">
                                {totalStock > 0
                                    ? `${totalStock.toLocaleString()} units`
                                    : "On order"}
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>

            <div className="px-5 pb-5 pt-2 flex items-center gap-2.5">
                <button
                    type="button"
                    onClick={() => onAddToQuote(tree)}
                    className="nat-btn nat-btn--primary flex-1 text-sm py-2.5 px-3"
                >
                    <Plus className="size-4" aria-hidden="true" />
                    <span>Request quote</span>
                </button>
                <Link
                    href={show.url({ tree: tree.slug })}
                    className="nat-btn nat-btn--secondary text-sm py-2.5 px-4"
                >
                    Specs
                </Link>
            </div>
        </article>
    );
}
