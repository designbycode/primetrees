import "react";
import { s as cn } from "../ssr.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/components/app/page-header.tsx
function PageHeader({ as: TitleTag = "h1", badgeText, title, description, actions, className, ...props }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cn("w-full pt-4 pb-8 border-b border-nat-line mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6", className),
		...props,
		children: [/* @__PURE__ */ jsxs("div", {
			className: "max-w-3xl",
			children: [
				badgeText && /* @__PURE__ */ jsx("p", {
					className: "nat-eyebrow mb-2.5",
					children: badgeText
				}),
				/* @__PURE__ */ jsx(TitleTag, {
					className: "font-serif-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-nat-dark",
					children: title
				}),
				description && /* @__PURE__ */ jsx("p", {
					className: "mt-3 text-base text-nat-muted leading-relaxed max-w-2xl",
					children: description
				})
			]
		}), actions && /* @__PURE__ */ jsx("div", {
			className: "flex shrink-0 flex-wrap gap-3",
			children: actions
		})]
	});
}
PageHeader.displayName = "PageHeader";
export { PageHeader as t };
