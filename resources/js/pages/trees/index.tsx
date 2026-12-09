import { useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/app/page-header";
import { FixedBotanicalBg } from "@/components/app/fixed-botanical-bg";
import { TreeCard } from "@/components/app/tree-card";
import { TreeFiltersBar } from "@/components/app/tree-filters-bar";
import { TreesEmptyState } from "@/components/app/trees-empty-state";
import Wrapper from "@/components/app/wrapper";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import {
    matchesTreeSearch,
    type Tree,
    type TreeCategory,
} from "@/lib/tree-stock";

interface TreesProps {
    treeCategories?: TreeCategory[];
}

export default function TreesPage({ treeCategories = [] }: TreesProps) {
    const { addItem, openQuoteDrawer } = useQuoteBasket();

    const [selectedCategoryId, setSelectedCategoryId] = useState<
        number | "all"
    >("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [isIndigenousFilter, setIsIndigenousFilter] = useState(false);
    const [isEvergreenFilter, setIsEvergreenFilter] = useState(false);

    useEffect(() => {
        if (typeof window === "undefined" || treeCategories.length === 0) {
            return;
        }
        const params = new URLSearchParams(window.location.search);
        const speciesParam = params.get("species");
        if (speciesParam) {
            setSearchQuery(speciesParam);
        }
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
            return matchesTreeSearch(searchQuery, {
                commonName: tree.common_name,
                botanicalName: tree.botanical_name,
                speciesName: tree.species?.name,
            });
        });
    }, [
        treeCategories,
        selectedCategoryId,
        searchQuery,
        isIndigenousFilter,
        isEvergreenFilter,
    ]);

    const handleAddToQuote = (tree: Tree) => {
        const availableStock = (tree.stock || []).filter(
            (s) => s.is_available && s.quantity > 0,
        );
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

    const handleResetFilters = () => {
        setSearchQuery("");
        setIsIndigenousFilter(false);
        setIsEvergreenFilter(false);
        setSelectedCategoryId("all");
    };

    const activeCategory =
        selectedCategoryId === "all"
            ? null
            : treeCategories.find((c) => c.id === selectedCategoryId) || null;

    return (
        <section className="relative overflow-hidden bg-nat-bg">
            <FixedBotanicalBg variant="light" />

            <Wrapper className="relative z-10 py-10 md:py-14">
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

                <TreeFiltersBar
                    treeCategories={treeCategories}
                    selectedCategoryId={selectedCategoryId}
                    onSelectCategory={setSelectedCategoryId}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    isIndigenousFilter={isIndigenousFilter}
                    onToggleIndigenous={() =>
                        setIsIndigenousFilter(!isIndigenousFilter)
                    }
                    isEvergreenFilter={isEvergreenFilter}
                    onToggleEvergreen={() =>
                        setIsEvergreenFilter(!isEvergreenFilter)
                    }
                    resultCount={filteredTrees.length}
                    activeCategoryDescription={activeCategory?.description}
                />

                {filteredTrees.length === 0 ? (
                    <TreesEmptyState onReset={handleResetFilters} />
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredTrees.map((tree) => (
                            <TreeCard
                                key={tree.id}
                                tree={tree}
                                onAddToQuote={handleAddToQuote}
                            />
                        ))}
                    </div>
                )}
            </Wrapper>
        </section>
    );
}
