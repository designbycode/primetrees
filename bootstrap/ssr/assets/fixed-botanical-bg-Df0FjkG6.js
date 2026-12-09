import { s as cn } from "../ssr.js";
import { jsx } from "react/jsx-runtime";
// resources/js/components/app/fixed-botanical-bg.tsx
function FixedBotanicalBg({ variant = "light", className }) {
	return /* @__PURE__ */ jsx("div", {
		"aria-hidden": "true",
		className: "pointer-events-none absolute inset-0 z-0 overflow-hidden",
		children: /* @__PURE__ */ jsx("div", {
			style: {
				backgroundImage: `url(${variant === "dark" ? "/images/nursery/trees-frame-dark.png" : "/images/nursery/trees-frame-light.png"})`,
				backgroundRepeat: "repeat-y",
				backgroundSize: "100% auto",
				backgroundPosition: "center top"
			},
			className: cn("absolute inset-0 bg-fixed opacity-5", className)
		})
	});
}
export { FixedBotanicalBg as t };
