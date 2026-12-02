import { useMemo, useState } from "react";
import { Link } from "@inertiajs/react";
import { ArrowDown, ArrowUp, ArrowUpDown, FileDown, Plus, Printer, RotateCcw, Search } from "lucide-react";
import { toast } from "sonner";
import { n as Wrapper, t as useQuoteBasket } from "../ssr.js";
import { t as PageHeader } from "./page-header-DaoiyeoP.js";
import { t as StockStatusBadge } from "./stock-status-badge-BRA531Zh.js";
import { t as show } from "./trees-DoYFGMng.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// resources/js/pages/availability-list.tsx
function AvailabilityList({ stocks = [] }) {
	const { addItem, openQuoteDrawer } = useQuoteBasket();
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedSpecies, setSelectedSpecies] = useState("");
	const [selectedSize, setSelectedSize] = useState("");
	const [selectedAvailability, setSelectedAvailability] = useState("all");
	const [sortKey, setSortKey] = useState("tree");
	const [sortDirection, setSortDirection] = useState("asc");
	const allSpecies = useMemo(() => {
		const set = /* @__PURE__ */ new Set();
		stocks.forEach((s) => {
			if (s.tree?.species?.name) set.add(s.tree.species.name);
		});
		return Array.from(set).sort();
	}, [stocks]);
	const allSizes = useMemo(() => {
		const set = /* @__PURE__ */ new Set();
		stocks.forEach((s) => {
			if (s.container_size) set.add(s.container_size);
		});
		return Array.from(set).sort((a, b) => {
			const numA = parseInt(a, 10);
			const numB = parseInt(b, 10);
			if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
			return a.localeCompare(b);
		});
	}, [stocks]);
	const lastUpdatedLabel = useMemo(() => {
		const latest = stocks.reduce((max, s) => {
			if (!s.updated_at) return max;
			const ts = Date.parse(s.updated_at);
			return isNaN(ts) ? max : Math.max(max, ts);
		}, 0);
		return (latest > 0 ? new Date(latest) : /* @__PURE__ */ new Date()).toLocaleDateString("en-ZA", {
			year: "numeric",
			month: "short",
			day: "numeric"
		});
	}, [stocks]);
	const handleSort = (key) => {
		if (sortKey === key) setSortDirection((prev) => prev === "asc" ? "desc" : prev === "desc" ? null : "asc");
		else {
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
				const matchCommon = stock.tree?.common_name?.toLowerCase().includes(q);
				const matchBotanical = stock.tree?.botanical_name?.toLowerCase().includes(q);
				const matchSpecies = stock.tree?.species?.name?.toLowerCase().includes(q);
				if (!matchCommon && !matchBotanical && !matchSpecies) return false;
			}
			if (selectedSpecies && stock.tree?.species?.name !== selectedSpecies) return false;
			if (selectedSize && stock.container_size !== selectedSize) return false;
			if (selectedAvailability === "available") {
				if (!stock.is_available || stock.quantity <= 0) return false;
			} else if (selectedAvailability === "low-stock") {
				if (!stock.is_available || stock.quantity <= 0 || stock.quantity > 150) return false;
			} else if (selectedAvailability === "out-of-stock") {
				if (stock.is_available && stock.quantity > 0) return false;
			}
			return true;
		});
		if (!sortDirection) return list;
		return [...list].sort((a, b) => {
			let cmp = 0;
			if (sortKey === "tree") cmp = (a.tree?.common_name || "").localeCompare(b.tree?.common_name || "");
			else if (sortKey === "species") cmp = (a.tree?.species?.name || "").localeCompare(b.tree?.species?.name || "");
			else if (sortKey === "container_size") cmp = (a.container_size || "").localeCompare(b.container_size || "");
			else if (sortKey === "quantity") cmp = a.quantity - b.quantity;
			else if (sortKey === "price") cmp = parseFloat(a.price || "0") - parseFloat(b.price || "0");
			return sortDirection === "asc" ? cmp : -cmp;
		});
	}, [
		stocks,
		searchQuery,
		selectedSpecies,
		selectedSize,
		selectedAvailability,
		sortKey,
		sortDirection
	]);
	const handleDownloadCsv = () => {
		const headers = [
			"Common Name",
			"Botanical Name",
			"Species",
			"Container Size",
			"Quantity Available",
			"Status",
			"Wholesale Price (ZAR)"
		];
		const rows = filteredStocks.map((s) => {
			const status = !s.is_available || s.quantity <= 0 ? "Sold out" : s.quantity <= 150 ? "Limited" : "In stock";
			return [
				`"${(s.tree?.common_name || "").replace(/"/g, "\"\"")}"`,
				`"${(s.tree?.botanical_name || "").replace(/"/g, "\"\"")}"`,
				`"${(s.tree?.species?.name || "").replace(/"/g, "\"\"")}"`,
				`"${s.container_size}"`,
				s.quantity,
				status,
				s.price ? `R ${s.price}` : "POA"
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
	const handleAddRowToQuote = (stock) => {
		addItem({
			treeId: stock.tree_id,
			commonName: stock.tree?.common_name || "Tree",
			botanicalName: stock.tree?.botanical_name || "",
			slug: stock.tree?.slug || "",
			containerSize: stock.container_size,
			quantity: 1
		});
	};
	const renderSortIcon = (key) => {
		if (sortKey !== key || !sortDirection) return /* @__PURE__ */ jsx(ArrowUpDown, {
			className: "size-3.5 opacity-50",
			"aria-hidden": "true"
		});
		return sortDirection === "asc" ? /* @__PURE__ */ jsx(ArrowUp, {
			className: "size-3.5 text-nat-green",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ jsx(ArrowDown, {
			className: "size-3.5 text-nat-green",
			"aria-hidden": "true"
		});
	};
	const isFiltersActive = searchQuery !== "" || selectedSpecies !== "" || selectedSize !== "" || selectedAvailability !== "all";
	return /* @__PURE__ */ jsxs(Wrapper, {
		className: "py-10 md:py-14",
		children: [
			/* @__PURE__ */ jsx(PageHeader, {
				badgeText: `Live Wholesale Stock · Updated ${lastUpdatedLabel}`,
				title: "Availability list",
				description: "Current nursery stock volumes across our 100L to 2000L container range. Filter by species, container size, or stock status, and add items directly to your quote basket.",
				actions: /* @__PURE__ */ jsxs(Fragment, { children: [
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: handleDownloadCsv,
						className: "nat-btn nat-btn--secondary",
						children: [/* @__PURE__ */ jsx(FileDown, {
							className: "size-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ jsx("span", { children: "Download CSV" })]
					}),
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => window.print(),
						className: "nat-btn nat-btn--secondary print:hidden",
						children: [/* @__PURE__ */ jsx(Printer, {
							className: "size-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ jsx("span", { children: "Print / PDF" })]
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: openQuoteDrawer,
						className: "nat-btn nat-btn--primary print:hidden",
						children: "Request a quote"
					})
				] })
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mb-6 rounded-md border border-nat-line bg-nat-surface p-4 sm:p-5 print:hidden",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
					children: [
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "avail-search",
							className: "block text-xs font-semibold uppercase tracking-wider text-nat-muted mb-1.5",
							children: "Search species"
						}), /* @__PURE__ */ jsxs("div", {
							className: "relative",
							children: [/* @__PURE__ */ jsx(Search, {
								className: "size-4 text-nat-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("input", {
								id: "avail-search",
								type: "search",
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								placeholder: "Common or botanical...",
								className: "w-full h-11 rounded-sm border border-nat-line bg-nat-bg/50 pl-9 pr-3 text-sm text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
							})]
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "avail-species",
							className: "block text-xs font-semibold uppercase tracking-wider text-nat-muted mb-1.5",
							children: "Category / Species"
						}), /* @__PURE__ */ jsxs("select", {
							id: "avail-species",
							value: selectedSpecies,
							onChange: (e) => setSelectedSpecies(e.target.value),
							className: "w-full h-11 rounded-sm border border-nat-line bg-nat-bg/50 px-3 text-sm text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20",
							children: [/* @__PURE__ */ jsx("option", {
								value: "",
								children: "All Species"
							}), allSpecies.map((s) => /* @__PURE__ */ jsx("option", {
								value: s,
								children: s
							}, s))]
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "avail-size",
							className: "block text-xs font-semibold uppercase tracking-wider text-nat-muted mb-1.5",
							children: "Container Size"
						}), /* @__PURE__ */ jsxs("select", {
							id: "avail-size",
							value: selectedSize,
							onChange: (e) => setSelectedSize(e.target.value),
							className: "w-full h-11 rounded-sm border border-nat-line bg-nat-bg/50 px-3 text-sm text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20",
							children: [/* @__PURE__ */ jsx("option", {
								value: "",
								children: "All Sizes"
							}), allSizes.map((s) => /* @__PURE__ */ jsx("option", {
								value: s,
								children: s
							}, s))]
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "avail-status",
							className: "block text-xs font-semibold uppercase tracking-wider text-nat-muted mb-1.5",
							children: "Stock Status"
						}), /* @__PURE__ */ jsxs("select", {
							id: "avail-status",
							value: selectedAvailability,
							onChange: (e) => setSelectedAvailability(e.target.value),
							className: "w-full h-11 rounded-sm border border-nat-line bg-nat-bg/50 px-3 text-sm text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20",
							children: [
								/* @__PURE__ */ jsx("option", {
									value: "all",
									children: "All Statuses"
								}),
								/* @__PURE__ */ jsx("option", {
									value: "available",
									children: "In Stock (Qty > 0)"
								}),
								/* @__PURE__ */ jsx("option", {
									value: "low-stock",
									children: "Limited (Qty ≤ 150)"
								}),
								/* @__PURE__ */ jsx("option", {
									value: "out-of-stock",
									children: "Sold Out"
								})
							]
						})] })
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "mt-4 pt-3 border-t border-nat-line flex flex-wrap items-center justify-between gap-3 text-xs text-nat-muted",
					children: [/* @__PURE__ */ jsxs("span", {
						className: "nat-tabular",
						children: [
							"Showing ",
							/* @__PURE__ */ jsx("strong", {
								className: "text-nat-dark",
								children: filteredStocks.length
							}),
							" ",
							"of ",
							stocks.length,
							" stock lines"
						]
					}), isFiltersActive && /* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: handleResetFilters,
						className: "inline-flex items-center gap-1.5 font-medium text-nat-green hover:underline",
						children: [/* @__PURE__ */ jsx(RotateCcw, {
							className: "size-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ jsx("span", { children: "Reset filters" })]
					})]
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "hidden md:block rounded-md border border-nat-line bg-nat-surface max-h-[72vh] overflow-auto",
				children: /* @__PURE__ */ jsxs("table", {
					className: "cat-table",
					children: [
						/* @__PURE__ */ jsxs("caption", {
							className: "sr-only",
							children: [
								"Prime Trees wholesale availability list as of",
								" ",
								lastUpdatedLabel
							]
						}),
						/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
							/* @__PURE__ */ jsx("th", {
								scope: "col",
								children: /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => handleSort("tree"),
									className: "inline-flex items-center gap-1.5 font-semibold text-nat-muted hover:text-nat-dark",
									children: [/* @__PURE__ */ jsx("span", { children: "Tree (Common & Botanical)" }), renderSortIcon("tree")]
								})
							}),
							/* @__PURE__ */ jsx("th", {
								scope: "col",
								children: /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => handleSort("species"),
									className: "inline-flex items-center gap-1.5 font-semibold text-nat-muted hover:text-nat-dark",
									children: [/* @__PURE__ */ jsx("span", { children: "Species Group" }), renderSortIcon("species")]
								})
							}),
							/* @__PURE__ */ jsx("th", {
								scope: "col",
								children: /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => handleSort("container_size"),
									className: "inline-flex items-center gap-1.5 font-semibold text-nat-muted hover:text-nat-dark",
									children: [/* @__PURE__ */ jsx("span", { children: "Container" }), renderSortIcon("container_size")]
								})
							}),
							/* @__PURE__ */ jsx("th", {
								scope: "col",
								children: /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => handleSort("quantity"),
									className: "inline-flex items-center gap-1.5 font-semibold text-nat-muted hover:text-nat-dark",
									children: [/* @__PURE__ */ jsx("span", { children: "Qty Available" }), renderSortIcon("quantity")]
								})
							}),
							/* @__PURE__ */ jsx("th", {
								scope: "col",
								children: "Status"
							}),
							/* @__PURE__ */ jsx("th", {
								scope: "col",
								children: /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => handleSort("price"),
									className: "inline-flex items-center gap-1.5 font-semibold text-nat-muted hover:text-nat-dark",
									children: [/* @__PURE__ */ jsx("span", { children: "Wholesale" }), renderSortIcon("price")]
								})
							}),
							/* @__PURE__ */ jsx("th", {
								scope: "col",
								className: "text-right print:hidden",
								children: "Action"
							})
						] }) }),
						/* @__PURE__ */ jsx("tbody", { children: filteredStocks.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
							colSpan: 7,
							className: "py-12 text-center text-sm text-nat-muted",
							children: "No stock lines match your current filters."
						}) }) : filteredStocks.map((stock) => /* @__PURE__ */ jsxs("tr", { children: [
							/* @__PURE__ */ jsxs("td", { children: [/* @__PURE__ */ jsx(Link, {
								href: show.url({ tree: stock.tree?.slug }),
								className: "font-serif-display text-base font-medium text-nat-dark hover:text-nat-green hover:underline block",
								children: stock.tree?.common_name
							}), /* @__PURE__ */ jsx("span", {
								className: "text-xs italic text-nat-muted",
								children: stock.tree?.botanical_name
							})] }),
							/* @__PURE__ */ jsx("td", {
								className: "text-nat-muted",
								children: stock.tree?.species?.name || "N/A"
							}),
							/* @__PURE__ */ jsx("td", {
								className: "font-semibold text-nat-dark",
								children: stock.container_size
							}),
							/* @__PURE__ */ jsx("td", {
								className: "font-medium text-nat-ink",
								children: stock.quantity.toLocaleString()
							}),
							/* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(StockStatusBadge, {
								isAvailable: stock.is_available,
								quantity: stock.quantity
							}) }),
							/* @__PURE__ */ jsx("td", {
								className: "font-medium text-nat-dark",
								children: stock.price ? `R ${stock.price}` : "POA"
							}),
							/* @__PURE__ */ jsx("td", {
								className: "text-right print:hidden",
								children: /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => handleAddRowToQuote(stock),
									className: "inline-flex items-center gap-1 rounded-sm border border-nat-green px-3 py-1.5 text-xs font-semibold text-nat-green hover:bg-nat-green hover:text-nat-on-dark transition-colors min-h-[36px]",
									children: [/* @__PURE__ */ jsx(Plus, {
										className: "size-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ jsx("span", { children: "Add to quote" })]
								})
							})
						] }, stock.id)) })
					]
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: "md:hidden space-y-3",
				children: filteredStocks.length === 0 ? /* @__PURE__ */ jsx("div", {
					className: "rounded-md border border-nat-line bg-nat-surface p-8 text-center text-sm text-nat-muted",
					children: "No stock lines match your current filters."
				}) : filteredStocks.map((stock) => /* @__PURE__ */ jsxs("article", {
					className: "rounded-md border border-nat-line bg-nat-surface p-4 space-y-3",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Link, {
								href: show.url({ tree: stock.tree?.slug }),
								className: "font-serif-display text-lg font-semibold text-nat-dark",
								children: stock.tree?.common_name
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs italic text-nat-muted",
								children: stock.tree?.botanical_name
							})] }), /* @__PURE__ */ jsx(StockStatusBadge, {
								isAvailable: stock.is_available,
								quantity: stock.quantity
							})]
						}),
						/* @__PURE__ */ jsxs("dl", {
							className: "grid grid-cols-3 gap-2 pt-2 border-t border-nat-line text-xs nat-tabular",
							children: [
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
									className: "text-nat-muted",
									children: "Container"
								}), /* @__PURE__ */ jsx("dd", {
									className: "font-semibold text-nat-dark",
									children: stock.container_size
								})] }),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
									className: "text-nat-muted",
									children: "Qty"
								}), /* @__PURE__ */ jsx("dd", {
									className: "font-semibold text-nat-dark",
									children: stock.quantity.toLocaleString()
								})] }),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
									className: "text-nat-muted",
									children: "Price"
								}), /* @__PURE__ */ jsx("dd", {
									className: "font-semibold text-nat-dark",
									children: stock.price ? `R ${stock.price}` : "POA"
								})] })
							]
						}),
						/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => handleAddRowToQuote(stock),
							className: "nat-btn nat-btn--primary w-full text-sm py-2.5",
							children: [/* @__PURE__ */ jsx(Plus, {
								className: "size-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "Add to quote" })]
						})
					]
				}, stock.id))
			})
		]
	});
}
export { AvailabilityList as default };
