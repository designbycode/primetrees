import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/components/app/stock-status-badge.tsx
function StockStatusBadge({ isAvailable, quantity, showQuantity = false }) {
	if (!isAvailable || quantity <= 0) return /* @__PURE__ */ jsxs("span", {
		className: "inline-flex items-center gap-1.5 rounded-sm bg-nat-out/10 px-2.5 py-1 text-xs font-medium text-nat-out",
		children: [/* @__PURE__ */ jsx(XCircle, {
			className: "size-3.5 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsx("span", { children: "Sold out" })]
	});
	if (quantity <= 150) return /* @__PURE__ */ jsxs("span", {
		className: "inline-flex items-center gap-1.5 rounded-sm bg-nat-low/12 px-2.5 py-1 text-xs font-medium text-nat-low-text",
		children: [/* @__PURE__ */ jsx(AlertTriangle, {
			className: "size-3.5 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsxs("span", { children: ["Limited", showQuantity ? ` (${quantity})` : ""] })]
	});
	return /* @__PURE__ */ jsxs("span", {
		className: "inline-flex items-center gap-1.5 rounded-sm bg-nat-green-soft px-2.5 py-1 text-xs font-medium text-nat-green-deep",
		children: [/* @__PURE__ */ jsx(CheckCircle2, {
			className: "size-3.5 shrink-0 text-nat-in-stock",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsxs("span", { children: ["In stock", showQuantity ? ` (${quantity})` : ""] })]
	});
}
export { StockStatusBadge as t };
