import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var TREE_PLACEHOLDER_IMAGE = "/images/tree-placeholder.jpg";
function classifyStock(isAvailable, quantity) {
	if (!isAvailable || quantity <= 0) return "sold-out";
	if (quantity <= 150) return "limited";
	return "in-stock";
}
function getStockStatusLabel(isAvailable, quantity, includeQuantity = false) {
	const status = classifyStock(isAvailable, quantity);
	if (status === "sold-out") return "Sold out";
	if (status === "limited") return includeQuantity ? `Limited (${quantity})` : "Limited";
	return includeQuantity ? `In stock (${quantity})` : "In stock";
}
function formatTreePrice(price) {
	return price ? `R ${price}` : "POA";
}
function matchesTreeSearch(query, fields) {
	const normalized = query.trim().toLowerCase();
	if (!normalized) return true;
	return (fields.commonName ?? "").toLowerCase().includes(normalized) || (fields.botanicalName ?? "").toLowerCase().includes(normalized) || (fields.speciesName ?? "").toLowerCase().includes(normalized);
}
// resources/js/components/app/stock-status-badge.tsx
function StockStatusBadge({ isAvailable, quantity, showQuantity = false }) {
	const status = classifyStock(isAvailable, quantity);
	const label = getStockStatusLabel(isAvailable, quantity, showQuantity);
	if (status === "sold-out") return /* @__PURE__ */ jsxs("span", {
		className: "inline-flex items-center gap-1.5 rounded-sm bg-nat-out/10 px-2.5 py-1 text-xs font-medium text-nat-out",
		children: [/* @__PURE__ */ jsx(XCircle, {
			className: "size-3.5 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsx("span", { children: label })]
	});
	if (status === "limited") return /* @__PURE__ */ jsxs("span", {
		className: "inline-flex items-center gap-1.5 rounded-sm bg-nat-low/12 px-2.5 py-1 text-xs font-medium text-nat-low-text",
		children: [/* @__PURE__ */ jsx(AlertTriangle, {
			className: "size-3.5 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsx("span", { children: label })]
	});
	return /* @__PURE__ */ jsxs("span", {
		className: "inline-flex items-center gap-1.5 rounded-sm bg-nat-green-soft px-2.5 py-1 text-xs font-medium text-nat-green-deep",
		children: [/* @__PURE__ */ jsx(CheckCircle2, {
			className: "size-3.5 shrink-0 text-nat-in-stock",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsx("span", { children: label })]
	});
}
export { getStockStatusLabel as a, formatTreePrice as i, TREE_PLACEHOLDER_IMAGE as n, matchesTreeSearch as o, classifyStock as r, StockStatusBadge as t };
