import { l as cn } from "../ssr.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/images/leafs-background-watercolor.jpg
var leafs_background_watercolor_default = "/build/assets/leafs-background-watercolor-CRxHkJkv.jpg";
// resources/js/components/app/fixed-botanical-bg.tsx
function FixedBotanicalBg({ variant = "light", className }) {
	const isDark = variant === "dark";
	return /* @__PURE__ */ jsxs("div", {
		"aria-hidden": "true",
		className: "pointer-events-none absolute inset-0 z-0 overflow-hidden",
		children: [/* @__PURE__ */ jsx("div", {
			style: {
				backgroundImage: `url(${leafs_background_watercolor_default})`,
				backgroundRepeat: "no-repeat",
				backgroundSize: "cover",
				backgroundPosition: "center"
			},
			className: cn("absolute inset-0 bg-fixed", isDark ? "opacity-10 invert" : "opacity-65 mix-blend-multiply", className)
		}), /* @__PURE__ */ jsx("div", { className: cn("absolute inset-0", isDark ? "bg-[radial-gradient(ellipse_68%_78%_at_50%_50%,var(--nat-dark)_28%,color-mix(in_srgb,var(--nat-dark)_75%,transparent)_65%,transparent_100%)]" : "bg-[radial-gradient(ellipse_68%_78%_at_50%_50%,var(--nat-bg)_28%,color-mix(in_srgb,var(--nat-bg)_75%,transparent)_65%,transparent_100%)]") })]
	});
}
export { FixedBotanicalBg as t };
