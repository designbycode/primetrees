import { useEffect, useMemo, useState } from "react";
import { t as PageHeader } from "./page-header-D2wjbV2K.js";
import { t as FixedBotanicalBg } from "./fixed-botanical-bg-Df0FjkG6.js";
import { Link } from "@inertiajs/react";
import { Plus, Search, X } from "lucide-react";
import { o as matchesTreeSearch, t as StockStatusBadge } from "./stock-status-badge-CgKnHFVG.js";
import { t as show } from "./trees-bac7RQKM.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { a as useQuoteBasket, o as Wrapper } from "../ssr.js";
// resources/js/components/app/tree-card.tsx
function TreeCard({ tree, onAddToQuote }) {
	const imageUrl = tree.image_urls?.[0]?.card || tree.image_urls?.[0]?.original || "/images/tree-placeholder.jpg";
	const totalStock = (tree.stock || []).reduce((sum, s) => sum + (s.is_available ? s.quantity : 0), 0);
	const sizes = (tree.stock || []).map((s) => s.container_size).filter(Boolean);
	return /* @__PURE__ */ jsxs("article", {
		className: "group flex flex-col justify-between rounded-md border border-nat-line bg-nat-surface overflow-hidden hover:border-nat-green transition-colors shadow-[0_2px_12px_rgba(20,37,28,0.04)]",
		children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Link, {
			href: show.url({ tree: tree.slug }),
			className: "block aspect-[4/3] w-full overflow-hidden bg-nat-surface-alt",
			children: /* @__PURE__ */ jsx("img", {
				src: imageUrl,
				alt: `${tree.common_name} (${tree.botanical_name})`,
				loading: "lazy",
				className: "h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
			})
		}), /* @__PURE__ */ jsxs("div", {
			className: "p-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ jsx(Link, {
						href: show.url({ tree: tree.slug }),
						className: "font-serif-display text-xl font-semibold text-nat-dark hover:text-nat-green transition-colors block",
						children: tree.common_name
					}), /* @__PURE__ */ jsx("p", {
						className: "text-sm italic text-nat-muted truncate",
						children: tree.botanical_name
					})]
				}), /* @__PURE__ */ jsx(StockStatusBadge, {
					isAvailable: totalStock > 0,
					quantity: totalStock
				})]
			}), /* @__PURE__ */ jsxs("dl", {
				className: "mt-4 pt-4 border-t border-nat-line grid grid-cols-2 gap-y-2 gap-x-4 text-xs",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
						className: "text-nat-muted",
						children: "Containers"
					}), /* @__PURE__ */ jsx("dd", {
						className: "font-medium text-nat-ink nat-tabular truncate",
						children: sizes.length > 0 ? sizes.join(", ") : "Enquire"
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
						className: "text-nat-muted",
						children: "Mature Height"
					}), /* @__PURE__ */ jsx("dd", {
						className: "font-medium text-nat-ink nat-tabular",
						children: tree.mature_height || "N/A"
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
						className: "text-nat-muted",
						children: "Foliage"
					}), /* @__PURE__ */ jsx("dd", {
						className: "font-medium text-nat-ink",
						children: tree.is_evergreen ? "Evergreen" : "Deciduous"
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
						className: "text-nat-muted",
						children: "Available Qty"
					}), /* @__PURE__ */ jsx("dd", {
						className: "font-medium text-nat-ink nat-tabular",
						children: totalStock > 0 ? `${totalStock.toLocaleString()} units` : "On order"
					})] })
				]
			})]
		})] }), /* @__PURE__ */ jsxs("div", {
			className: "px-5 pb-5 pt-2 flex items-center gap-2.5",
			children: [/* @__PURE__ */ jsxs("button", {
				type: "button",
				onClick: () => onAddToQuote(tree),
				className: "nat-btn nat-btn--primary flex-1 text-sm py-2.5 px-3",
				children: [/* @__PURE__ */ jsx(Plus, {
					className: "size-4",
					"aria-hidden": "true"
				}), /* @__PURE__ */ jsx("span", { children: "Request quote" })]
			}), /* @__PURE__ */ jsx(Link, {
				href: show.url({ tree: tree.slug }),
				className: "nat-btn nat-btn--secondary text-sm py-2.5 px-4",
				children: "Specs"
			})]
		})]
	});
}
// resources/js/components/app/tree-filters-bar.tsx
function TreeFiltersBar({ treeCategories, selectedCategoryId, onSelectCategory, searchQuery, onSearchChange, isIndigenousFilter, onToggleIndigenous, isEvergreenFilter, onToggleEvergreen, resultCount, activeCategoryDescription }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "mb-8 space-y-4",
		children: [
			/* @__PURE__ */ jsxs("div", {
				role: "tablist",
				"aria-label": "Tree categories",
				className: "flex flex-wrap gap-2 border-b border-nat-line pb-4",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					role: "tab",
					"aria-selected": selectedCategoryId === "all",
					onClick: () => onSelectCategory("all"),
					className: `px-4 py-2.5 rounded-sm text-sm font-medium transition-colors min-h-[44px] ${selectedCategoryId === "all" ? "bg-nat-green text-nat-on-dark" : "bg-nat-surface text-nat-ink border border-nat-line hover:bg-nat-surface-alt"}`,
					children: "All Categories"
				}), treeCategories.map((cat) => {
					const isSelected = selectedCategoryId === cat.id;
					return /* @__PURE__ */ jsx("button", {
						type: "button",
						role: "tab",
						"aria-selected": isSelected,
						onClick: () => onSelectCategory(cat.id),
						className: `px-4 py-2.5 rounded-sm text-sm font-medium transition-colors min-h-[44px] ${isSelected ? "bg-nat-green text-nat-on-dark" : "bg-nat-surface text-nat-ink border border-nat-line hover:bg-nat-surface-alt"}`,
						children: cat.name
					}, cat.id);
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "relative flex-1 max-w-md",
					children: [
						/* @__PURE__ */ jsx(Search, {
							className: "size-4 text-nat-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ jsx("input", {
							type: "search",
							value: searchQuery,
							onChange: (e) => onSearchChange(e.target.value),
							placeholder: "Search common or botanical name...",
							"aria-label": "Search trees by common or botanical name",
							className: "w-full h-11 rounded-sm border border-nat-line bg-nat-surface pl-10 pr-9 text-base text-nat-ink placeholder:text-nat-muted focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
						}),
						searchQuery && /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => onSearchChange(""),
							"aria-label": "Clear search",
							className: "absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-nat-muted hover:text-nat-ink",
							children: /* @__PURE__ */ jsx(X, { className: "size-4" })
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-2.5",
					children: [
						/* @__PURE__ */ jsx("button", {
							type: "button",
							"aria-pressed": isIndigenousFilter,
							onClick: onToggleIndigenous,
							className: `px-3.5 py-2 rounded-sm text-sm font-medium border transition-colors min-h-[44px] ${isIndigenousFilter ? "bg-nat-green-soft border-nat-green text-nat-green-deep" : "bg-nat-surface border-nat-line text-nat-ink hover:bg-nat-surface-alt"}`,
							children: "Indigenous only"
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							"aria-pressed": isEvergreenFilter,
							onClick: onToggleEvergreen,
							className: `px-3.5 py-2 rounded-sm text-sm font-medium border transition-colors min-h-[44px] ${isEvergreenFilter ? "bg-nat-green-soft border-nat-green text-nat-green-deep" : "bg-nat-surface border-nat-line text-nat-ink hover:bg-nat-surface-alt"}`,
							children: "Evergreen only"
						}),
						/* @__PURE__ */ jsxs("span", {
							className: "text-sm text-nat-muted nat-tabular ml-1",
							children: [resultCount, " species"]
						})
					]
				})]
			}),
			activeCategoryDescription && /* @__PURE__ */ jsx("p", {
				className: "text-sm text-nat-muted max-w-3xl",
				children: activeCategoryDescription
			})
		]
	});
}
// resources/js/components/app/trees-empty-state.tsx
function TreesEmptyState({ onReset }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "rounded-md border border-nat-line bg-nat-surface p-12 text-center",
		children: [
			/* @__PURE__ */ jsx("img", {
				src: "/images/nursery/botanical-watercolor-sapling.jpg",
				alt: "Watercolor illustration of a young specimen sapling",
				loading: "lazy",
				className: "mx-auto mb-4 size-24 object-contain mix-blend-multiply"
			}),
			/* @__PURE__ */ jsx("h2", {
				className: "font-serif-display text-2xl font-semibold text-nat-dark",
				children: "No matching trees found"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-2 text-sm text-nat-muted",
				children: "Try clearing your search or switching category filters."
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: onReset,
				className: "nat-btn nat-btn--secondary mt-6",
				children: "Reset filters"
			})
		]
	});
}
// resources/js/pages/trees/index.tsx
function TreesPage({ treeCategories = [] }) {
	const { addItem, openQuoteDrawer } = useQuoteBasket();
	const [selectedCategoryId, setSelectedCategoryId] = useState("all");
	const [searchQuery, setSearchQuery] = useState("");
	const [isIndigenousFilter, setIsIndigenousFilter] = useState(false);
	const [isEvergreenFilter, setIsEvergreenFilter] = useState(false);
	useEffect(() => {
		if (typeof window === "undefined" || treeCategories.length === 0) return;
		const params = new URLSearchParams(window.location.search);
		const speciesParam = params.get("species");
		if (speciesParam) setSearchQuery(speciesParam);
		const categoryParam = params.get("category")?.toLowerCase();
		if (categoryParam) {
			const match = treeCategories.find((c) => c.slug.toLowerCase() === categoryParam || c.slug.toLowerCase().includes(categoryParam) || c.name.toLowerCase().includes(categoryParam));
			if (match) setSelectedCategoryId(match.id);
		}
	}, [treeCategories]);
	const filteredTrees = useMemo(() => {
		let sourceTrees = [];
		if (selectedCategoryId === "all" || searchQuery.trim() !== "") {
			const seen = /* @__PURE__ */ new Set();
			for (const cat of treeCategories) for (const tree of cat.trees || []) if (!seen.has(tree.id)) {
				seen.add(tree.id);
				sourceTrees.push(tree);
			}
		} else sourceTrees = treeCategories.find((c) => c.id === selectedCategoryId)?.trees || [];
		return sourceTrees.filter((tree) => {
			if (isIndigenousFilter && !tree.is_indigenous) return false;
			if (isEvergreenFilter && !tree.is_evergreen) return false;
			return matchesTreeSearch(searchQuery, {
				commonName: tree.common_name,
				botanicalName: tree.botanical_name,
				speciesName: tree.species?.name
			});
		});
	}, [
		treeCategories,
		selectedCategoryId,
		searchQuery,
		isIndigenousFilter,
		isEvergreenFilter
	]);
	const handleAddToQuote = (tree) => {
		const containerSize = ((tree.stock || []).filter((s) => s.is_available && s.quantity > 0)[0] || tree.stock?.[0])?.container_size || "100L";
		addItem({
			treeId: tree.id,
			commonName: tree.common_name,
			botanicalName: tree.botanical_name,
			slug: tree.slug,
			containerSize,
			quantity: 1,
			imageUrl: tree.image_urls?.[0]?.thumb
		});
	};
	const handleResetFilters = () => {
		setSearchQuery("");
		setIsIndigenousFilter(false);
		setIsEvergreenFilter(false);
		setSelectedCategoryId("all");
	};
	const activeCategory = selectedCategoryId === "all" ? null : treeCategories.find((c) => c.id === selectedCategoryId) || null;
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden bg-nat-bg",
		children: [/* @__PURE__ */ jsx(FixedBotanicalBg, { variant: "light" }), /* @__PURE__ */ jsxs(Wrapper, {
			className: "relative z-10 py-10 md:py-14",
			children: [
				/* @__PURE__ */ jsx(PageHeader, {
					badgeText: "Wholesale Tree Directory",
					title: "View our trees",
					description: "Uniform, nursery-grown shade, ornamental, indigenous, and exotic trees from 100L containers to 2000L mature specimens.",
					actions: /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: openQuoteDrawer,
						className: "nat-btn nat-btn--primary",
						children: "Open quote basket"
					})
				}),
				/* @__PURE__ */ jsx(TreeFiltersBar, {
					treeCategories,
					selectedCategoryId,
					onSelectCategory: setSelectedCategoryId,
					searchQuery,
					onSearchChange: setSearchQuery,
					isIndigenousFilter,
					onToggleIndigenous: () => setIsIndigenousFilter(!isIndigenousFilter),
					isEvergreenFilter,
					onToggleEvergreen: () => setIsEvergreenFilter(!isEvergreenFilter),
					resultCount: filteredTrees.length,
					activeCategoryDescription: activeCategory?.description
				}),
				filteredTrees.length === 0 ? /* @__PURE__ */ jsx(TreesEmptyState, { onReset: handleResetFilters }) : /* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
					children: filteredTrees.map((tree) => /* @__PURE__ */ jsx(TreeCard, {
						tree,
						onAddToQuote: handleAddToQuote
					}, tree.id))
				})
			]
		})]
	});
}
export { TreesPage as default };
