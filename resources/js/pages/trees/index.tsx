import { useEffect, useMemo, useState } from "react";
import { Link } from "@inertiajs/react";
import { Plus, Search, X } from "lucide-react";
import Wrapper from "@/components/app/wrapper";
import { PageHeader } from "@/components/app/page-header";
import { StockStatusBadge } from "@/components/app/stock-status-badge";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import { show } from "@/routes/trees";

interface TreeStock {
    id: number;
    container_size: string;
    quantity: number;
    price: string | null;
    is_available: boolean;
}

interface Species {
    id: number;
    name: string;
    common_name?: string;
}

interface Tree {
    id: number;
    common_name: string;
    botanical_name: string;
    slug: string;
    short_description: string | null;
    description: string | null;
    mature_height: string | null;
    mature_width: string | null;
    growth_rate: string | null;
    is_evergreen: boolean;
    is_indigenous: boolean;
    is_featured: boolean;
    image_urls: Array<{
        original: string;
        thumb: string;
        card: string;
        large: string;
    }>;
    stock: TreeStock[];
    species?: Species;
}

interface TreeCategory {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    trees: Tree[];
}

interface TreesProps {
    treeCategories?: TreeCategory[];
}

export default function TreesPage({ treeCategories = [] }: TreesProps) {
    const { addItem, openQuoteDrawer } = useQuoteBasket();

    const [selectedCategoryId, setSelectedCategoryId] = useState<number | "all">(
        "all",
    );
    const [searchQuery, setSearchQuery] = useState("");
    const [isIndigenousFilter, setIsIndigenousFilter] = useState(false);
    const [isEvergreenFilter, setIsEvergreenFilter] = useState(false);

    useEffect(() => {
        if (typeof window === "undefined" || treeCategories.length === 0) {
            return;
        }
        const params = new URLSearchParams(window.location.search);
        const categoryParam = params.get("category")?.toLowerCase();
        if (categoryParam) {
            const match = treeCategories.find(
                (c) =>
                    c.slug.toLowerCase() === categoryParam ||
                    c.slug.toLowerCase().includes(categoryParam) ||
                    c.name.toLowerCase().includes(categoryParam),
            );
            if (match) {
                setSelectedCategoryId(match.id);
            }
        }
    }, [treeCategories]);

    const filteredTrees = useMemo(() => {
        let sourceTrees: Tree[] = [];

        if (selectedCategoryId === "all" || searchQuery.trim() !== "") {
            const seen = new Set<number>();
            for (const cat of treeCategories) {
                for (const tree of cat.trees || []) {
                    if (!seen.has(tree.id)) {
                        seen.add(tree.id);
                        sourceTrees.push(tree);
                    }
                }
            }
        } else {
            const cat = treeCategories.find((c) => c.id === selectedCategoryId);
            sourceTrees = cat?.trees || [];
        }

        return sourceTrees.filter((tree) => {
            if (isIndigenousFilter && !tree.is_indigenous) {
                return false;
            }
            if (isEvergreenFilter && !tree.is_evergreen) {
                return false;
            }
            if (searchQuery.trim() !== "") {
                const q = searchQuery.toLowerCase();
                const matchesCommon = tree.common_name?.toLowerCase().includes(q);
                const matchesBotanical = tree.botanical_name
                    ?.toLowerCase()
                    .includes(q);
                const matchesSpecies = tree.species?.name
                    ?.toLowerCase()
                    .includes(q);
                if (!matchesCommon && !matchesBotanical && !matchesSpecies) {
                    return false;
                }
            }
            return true;
        });
    }, [
        treeCategories,
        selectedCategoryId,
        searchQuery,
        isIndigenousFilter,
        isEvergreenFilter,
    ]);

    const handleAddToQuote = (tree: Tree) => {
        const availableStock = (tree.stock || []).filter((s) => s.is_available && s.quantity > 0);
        const chosen = availableStock[0] || tree.stock?.[0];
        const containerSize = chosen?.container_size || "100L";

        addItem({
            treeId: tree.id,
            commonName: tree.common_name,
            botanicalName: tree.botanical_name,
            slug: tree.slug,
            containerSize,
            quantity: 1,
            imageUrl: tree.image_urls?.[0]?.thumb,
        });
    };

    const activeCategory =
        selectedCategoryId === "all"
            ? null
            : treeCategories.find((c) => c.id === selectedCategoryId) || null;

    return (
        <Wrapper className="py-10 md:py-14">
            <PageHeader
                badgeText="Wholesale Tree Directory"
                title="View our trees"
                description="Uniform, nursery-grown shade, ornamental, indigenous, and exotic trees from 100L containers to 2000L mature specimens."
                actions={
                    <button
                        type="button"
                        onClick={openQuoteDrawer}
                        className="nat-btn nat-btn--primary"
                    >
                        Open quote basket
                    </button>
                }
            />

            {/* Visible Filter Bar */}
            <div className="mb-8 space-y-4">
                {/* Category Tabs */}
                <div
                    role="tablist"
                    aria-label="Tree categories"
                    className="flex flex-wrap gap-2 border-b border-nat-line pb-4"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={selectedCategoryId === "all"}
                        onClick={() => setSelectedCategoryId("all")}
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
                                onClick={() => setSelectedCategoryId(cat.id)}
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

                {/* Search & Attribute Toggles */}
                <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
                    <div className="relative flex-1 max-w-md">
                        <Search
                            className="size-4 text-nat-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                        />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search common or botanical name..."
                            aria-label="Search trees by common or botanical name"
                            className="w-full h-11 rounded-sm border border-nat-line bg-nat-surface pl-10 pr-9 text-base text-nat-ink placeholder:text-nat-muted focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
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
                            onClick={() =>
                                setIsIndigenousFilter(!isIndigenousFilter)
                            }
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
                            onClick={() =>
                                setIsEvergreenFilter(!isEvergreenFilter)
                            }
                            className={`px-3.5 py-2 rounded-sm text-sm font-medium border transition-colors min-h-[44px] ${
                                isEvergreenFilter
                                    ? "bg-nat-green-soft border-nat-green text-nat-green-deep"
                                    : "bg-nat-surface border-nat-line text-nat-ink hover:bg-nat-surface-alt"
                            }`}
                        >
                            Evergreen only
                        </button>

                        <span className="text-sm text-nat-muted nat-tabular ml-1">
                            {filteredTrees.length}{" "}
                            {filteredTrees.length === 1 ? "species" : "species"}
                        </span>
                    </div>
                </div>

                {activeCategory?.description && (
                    <p className="text-sm text-nat-muted max-w-3xl">
                        {activeCategory.description}
                    </p>
                )}
            </div>

            {/* Spec Cards Grid */}
            {filteredTrees.length === 0 ? (
                <div className="rounded-md border border-nat-line bg-nat-surface p-12 text-center">
                    <h2 className="font-serif-display text-2xl font-semibold text-nat-dark">
                        No matching trees found
                    </h2>
                    <p className="mt-2 text-sm text-nat-muted">
                        Try clearing your search or switching category filters.
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            setSearchQuery("");
                            setIsIndigenousFilter(false);
                            setIsEvergreenFilter(false);
                            setSelectedCategoryId("all");
                        }}
                        className="nat-btn nat-btn--secondary mt-6"
                    >
                        Reset filters
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTrees.map((tree) => {
                        const imageUrl =
                            tree.image_urls?.[0]?.card ||
                            tree.image_urls?.[0]?.original ||
                            "/images/tree-placeholder.jpg";

                        const totalStock = (tree.stock || []).reduce(
                            (sum, s) => sum + (s.is_available ? s.quantity : 0),
                            0,
                        );
                        const sizes = (tree.stock || [])
                            .map((s) => s.container_size)
                            .filter(Boolean);

                        return (
                            <article
                                key={tree.id}
                                className="group flex flex-col justify-between rounded-md border border-nat-line bg-nat-surface overflow-hidden hover:border-nat-green transition-colors shadow-[0_2px_12px_rgba(20,37,28,0.04)]"
                            >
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
                                                    href={show.url({
                                                        tree: tree.slug,
                                                    })}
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

                                        {/* Compact Spec List */}
                                        <dl className="mt-4 pt-4 border-t border-nat-line grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                                            <div>
                                                <dt className="text-nat-muted">
                                                    Containers
                                                </dt>
                                                <dd className="font-medium text-nat-ink nat-tabular truncate">
                                                    {sizes.length > 0
                                                        ? sizes.join(", ")
                                                        : "Enquire"}
                                                </dd>
                                            </div>
                                            <div>
                                                <dt className="text-nat-muted">
                                                    Mature Height
                                                </dt>
                                                <dd className="font-medium text-nat-ink nat-tabular">
                                                    {tree.mature_height || "N/A"}
                                                </dd>
                                            </div>
                                            <div>
                                                <dt className="text-nat-muted">
                                                    Foliage
                                                </dt>
                                                <dd className="font-medium text-nat-ink">
                                                    {tree.is_evergreen
                                                        ? "Evergreen"
                                                        : "Deciduous"}
                                                </dd>
                                            </div>
                                            <div>
                                                <dt className="text-nat-muted">
                                                    Available Qty
                                                </dt>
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
                                        onClick={() => handleAddToQuote(tree)}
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
                    })}
                </div>
            )}
        </Wrapper>
    );
}
