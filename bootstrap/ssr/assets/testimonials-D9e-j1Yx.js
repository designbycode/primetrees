import { Link } from "@inertiajs/react";
import { t as FixedBotanicalBg } from "./fixed-botanical-bg-CrtAZS6o.js";
import { t as PageHeader } from "./page-header-DfyncVXP.js";
import { ArrowRight } from "lucide-react";
import { c as Wrapper, d as availabilityList, m as trees, o as SECTORS_SUPPLIED, s as useQuoteBasket } from "../ssr.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { t as TestimonialCard } from "./testimonial-card-pxfG76oL.js";
// resources/js/components/app/sectors-supplied-section.tsx
function SectorsSuppliedSection() {
	const { openQuoteDrawer } = useQuoteBasket();
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden bg-nat-dark text-nat-on-dark py-16",
		children: [/* @__PURE__ */ jsx(FixedBotanicalBg, { variant: "dark" }), /* @__PURE__ */ jsxs(Wrapper, {
			className: "relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "max-w-xl",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "nat-eyebrow nat-eyebrow--on-dark mb-2",
						children: "Who We Supply"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "font-serif-display text-3xl font-semibold text-nat-on-dark",
						children: "Built for commercial & estate projects"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: SECTORS_SUPPLIED.map((sector) => /* @__PURE__ */ jsx("span", {
							className: "rounded-sm border border-white/20 bg-white/[0.06] px-3 py-1 text-xs font-medium text-nat-on-dark/90",
							children: sector
						}, sector))
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-3 shrink-0",
				children: [/* @__PURE__ */ jsxs(Link, {
					href: trees.url(),
					className: "nat-btn nat-btn--accent",
					children: [/* @__PURE__ */ jsx("span", { children: "Browse tree catalogue" }), /* @__PURE__ */ jsx(ArrowRight, {
						className: "size-4",
						"aria-hidden": "true"
					})]
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: openQuoteDrawer,
					className: "nat-btn nat-btn--on-dark",
					children: "Request a trade quote"
				})]
			})]
		})]
	});
}
// resources/js/components/app/testimonials-grid-section.tsx
function TestimonialsGridSection({ testimonials = [] }) {
	if (testimonials.length === 0) return /* @__PURE__ */ jsx("p", {
		className: "rounded-md border border-nat-line bg-nat-surface p-8 text-center text-sm text-nat-muted",
		children: "Client testimonials will appear here soon."
	});
	return /* @__PURE__ */ jsx("div", {
		className: "grid grid-cols-1 md:grid-cols-2 gap-6",
		children: testimonials.map((testimonial) => /* @__PURE__ */ jsx(TestimonialCard, {
			testimonial,
			variant: "light"
		}, testimonial.id ?? testimonial.company))
	});
}
// resources/js/pages/testimonials.tsx
function TestimonialsPage({ testimonials = [] }) {
	const { openQuoteDrawer } = useQuoteBasket();
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden bg-nat-bg",
		children: [/* @__PURE__ */ jsx(FixedBotanicalBg, { variant: "light" }), /* @__PURE__ */ jsxs(Wrapper, {
			className: "relative z-10 py-10 md:py-14",
			children: [/* @__PURE__ */ jsx(PageHeader, {
				badgeText: "Trade Proof & Client Feedback",
				title: "What clients say about us",
				description: "Long-standing partnerships with leading Western Cape landscape contractors, designers, and commercial developers built on uniform stock and on-time delivery.",
				actions: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Link, {
					href: availabilityList.url(),
					className: "nat-btn nat-btn--secondary",
					children: "View availability"
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: openQuoteDrawer,
					className: "nat-btn nat-btn--primary",
					children: "Request a quote"
				})] })
			}), /* @__PURE__ */ jsx(TestimonialsGridSection, { testimonials })]
		})]
	}), /* @__PURE__ */ jsx(SectorsSuppliedSection, {})] });
}
export { TestimonialsPage as default };
