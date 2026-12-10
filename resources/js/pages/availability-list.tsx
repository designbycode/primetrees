import { useMemo, useState } from "react";
import { FileDown, FileText } from "lucide-react";
import { toast } from "sonner";
import { AvailabilityFilterBar } from "@/components/app/availability-filter-bar";
import { AvailabilityStockCard } from "@/components/app/availability-stock-card";
import {
    AvailabilityTableSection,
    type AvailabilitySortDirection,
    type AvailabilitySortKey,
} from "@/components/app/availability-table-section";
import { PageHeader } from "@/components/app/page-header";
import { FixedBotanicalBg } from "@/components/app/fixed-botanical-bg";
import Wrapper from "@/components/app/wrapper";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import { useSiteSettings } from "@/hooks/use-site-settings";
import {
    downloadAvailabilityCsv,
    type AvailabilityStockRow,
} from "@/lib/availability-csv";
import { downloadAvailabilityPdf } from "@/lib/availability-pdf";
import { classifyStock, matchesTreeSearch } from "@/lib/tree-stock";

interface AvailabilityListProps {
    stocks?: AvailabilityStockRow[];
}

export default function AvailabilityList({
    stocks = [],
}: AvailabilityListProps) {
    const { addItem, openQuoteDrawer } = useQuoteBasket();
    const settings = useSiteSettings();

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedSpecies, setSelectedSpecies] = useState("");
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedAvailability, setSelectedAvailability] = useState("all");

    const [sortKey, setSortKey] = useState<AvailabilitySortKey>("tree");
    const [sortDirection, setSortDirection] =
        useState<AvailabilitySortDirection>("asc");
    const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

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

    const handleSort = (key: AvailabilitySortKey) => {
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
            if (
                !matchesTreeSearch(searchQuery, {
                    commonName: stock.tree?.common_name,
                    botanicalName: stock.tree?.botanical_name,
                    speciesName: stock.tree?.species?.name,
                })
            ) {
                return false;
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

            const status = classifyStock(stock.is_available, stock.quantity);
            if (selectedAvailability === "available" && status === "sold-out") {
                return false;
            }
            if (selectedAvailability === "low-stock" && status !== "limited") {
                return false;
            }
            if (
                selectedAvailability === "out-of-stock" &&
                status !== "sold-out"
            ) {
                return false;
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
        downloadAvailabilityCsv(filteredStocks);
        toast.success("Availability list downloaded as CSV.");
    };

    const handleDownloadPdf = async () => {
        if (isDownloadingPdf) {
            return;
        }
        setIsDownloadingPdf(true);
        try {
            await downloadAvailabilityPdf({
                rows: filteredStocks.map((s) => ({
                    commonName: s.tree?.common_name || "Tree",
                    botanicalName: s.tree?.botanical_name || "",
                    containerSize: s.container_size,
                    quantity: s.quantity,
                })),
                lastUpdatedLabel,
                siteSettings: settings,
            });
            toast.success("Availability list downloaded as PDF.");
        } catch {
            toast.error("Failed to generate PDF. Please try again.");
        } finally {
            setIsDownloadingPdf(false);
        }
    };

    const handleAddRowToQuote = (stock: AvailabilityStockRow) => {
        addItem({
            treeId: stock.tree_id,
            commonName: stock.tree?.common_name || "Tree",
            botanicalName: stock.tree?.botanical_name || "",
            slug: stock.tree?.slug || "",
            containerSize: stock.container_size,
            quantity: 1,
        });
    };

    const isFiltersActive =
        searchQuery !== "" ||
        selectedSpecies !== "" ||
        selectedSize !== "" ||
        selectedAvailability !== "all";

    return (
        <section className="relative overflow-hidden bg-nat-bg">
            <FixedBotanicalBg variant="light" />
            <Wrapper className="relative z-10 py-10 md:py-14">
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
                                <FileDown
                                    className="size-4"
                                    aria-hidden="true"
                                />
                                <span>Download CSV</span>
                            </button>
                            <button
                                type="button"
                                onClick={handleDownloadPdf}
                                disabled={isDownloadingPdf}
                                className="nat-btn nat-btn--secondary print:hidden disabled:opacity-60"
                            >
                                <FileText
                                    className="size-4"
                                    aria-hidden="true"
                                />
                                <span>
                                    {isDownloadingPdf
                                        ? "Generating PDF..."
                                        : "Download PDF"}
                                </span>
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

                <AvailabilityFilterBar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    selectedSpecies={selectedSpecies}
                    onSpeciesChange={setSelectedSpecies}
                    allSpecies={allSpecies}
                    selectedSize={selectedSize}
                    onSizeChange={setSelectedSize}
                    allSizes={allSizes}
                    selectedAvailability={selectedAvailability}
                    onAvailabilityChange={setSelectedAvailability}
                    filteredCount={filteredStocks.length}
                    totalCount={stocks.length}
                    isFiltersActive={isFiltersActive}
                    onReset={handleResetFilters}
                />

                <AvailabilityTableSection
                    stocks={filteredStocks}
                    lastUpdatedLabel={lastUpdatedLabel}
                    sortKey={sortKey}
                    sortDirection={sortDirection}
                    onSort={handleSort}
                    onAddToQuote={handleAddRowToQuote}
                />

                <div className="md:hidden space-y-3">
                    {filteredStocks.length === 0 ? (
                        <div className="rounded-md border border-nat-line bg-nat-surface p-8 text-center text-sm text-nat-muted">
                            No stock lines match your current filters.
                        </div>
                    ) : (
                        filteredStocks.map((stock) => (
                            <AvailabilityStockCard
                                key={stock.id}
                                stock={stock}
                                onAddToQuote={handleAddRowToQuote}
                            />
                        ))
                    )}
                </div>
            </Wrapper>
        </section>
    );
}
