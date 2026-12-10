import { t as WatercolorInsetFrame } from "./watercolor-inset-frame-MsCOsZ13.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/components/app/testimonial-card.tsx
function TestimonialCard({ testimonial, variant = "light", usePreviewQuote = false }) {
	const quoteText = usePreviewQuote && testimonial.previewQuote ? testimonial.previewQuote : testimonial.quote;
	if (variant === "dark") return /* @__PURE__ */ jsx(WatercolorInsetFrame, {
		as: "figure",
		variant: "dark",
		sprigSize: "sm",
		className: "h-full",
		innerClassName: "h-full p-6",
		children: /* @__PURE__ */ jsxs("div", {
			className: "flex h-full flex-col justify-between",
			children: [/* @__PURE__ */ jsxs("blockquote", {
				className: "text-base text-nat-on-dark/90 leading-relaxed",
				children: [
					"“",
					quoteText,
					"”"
				]
			}), /* @__PURE__ */ jsxs("figcaption", {
				className: "mt-6 pt-4 border-t border-white/10 flex items-center gap-3.5",
				children: [testimonial.avatar && /* @__PURE__ */ jsx("img", {
					src: testimonial.avatar,
					alt: testimonial.company,
					loading: "lazy",
					className: "size-11 rounded-full object-cover border border-white/20 shrink-0"
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
					className: "text-sm font-semibold text-nat-on-dark",
					children: testimonial.company
				}), /* @__PURE__ */ jsx("div", {
					className: "text-xs text-nat-on-dark-muted",
					children: testimonial.author
				})] })]
			})]
		})
	});
	return /* @__PURE__ */ jsx(WatercolorInsetFrame, {
		as: "figure",
		variant: "light",
		sprigSize: "sm",
		className: "h-full",
		innerClassName: "h-full p-6 sm:p-8",
		children: /* @__PURE__ */ jsxs("div", {
			className: "flex h-full flex-col justify-between",
			children: [/* @__PURE__ */ jsxs("blockquote", {
				className: "text-base text-nat-ink leading-relaxed",
				children: [
					"“",
					quoteText,
					"”"
				]
			}), /* @__PURE__ */ jsxs("figcaption", {
				className: "mt-6 pt-5 border-t border-nat-line flex items-center gap-4",
				children: [testimonial.avatar && /* @__PURE__ */ jsx("img", {
					src: testimonial.avatar,
					alt: testimonial.company,
					loading: "lazy",
					className: "size-12 rounded-full object-cover border border-nat-line shrink-0"
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
					className: "font-serif-display text-base font-semibold text-nat-dark",
					children: testimonial.company
				}), /* @__PURE__ */ jsx("div", {
					className: "text-xs font-medium text-nat-muted",
					children: testimonial.author
				})] })]
			})]
		})
	});
}
export { TestimonialCard as t };
