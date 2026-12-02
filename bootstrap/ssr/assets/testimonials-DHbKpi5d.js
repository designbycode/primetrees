import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import { a as availabilityList, c as trees, n as Wrapper, t as useQuoteBasket } from "../ssr.js";
import { t as PageHeader } from "./page-header-DaoiyeoP.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// resources/js/pages/testimonials.tsx
var TESTIMONIALS = [
	{
		company: "Alan Dawson Gardens",
		author: "Alan Dawson",
		avatar: "/images/nursery/testimonial-alan-dawson.jpg",
		quote: "In striving to give the best landscape service and experience that we at Alan Dawson Gardens can give, it is vital that we align ourselves with good quality nurseries, suppliers and subcontractors. In Prime Trees, we have found an incredible partner that delivers on all levels all the time. The service and personal attention that we receive are simply outstanding. The trees we receive on-site are always of an incredible standard and quality. The full service that we receive from Prime Trees from order to planting and aftercare is commendable."
	},
	{
		company: "Paarman Landscapes",
		author: "Clayton Laue",
		avatar: "/images/nursery/testimonial-paarman.jpg",
		quote: "As the owner of Paarman Landscapes, I have built good relationships with suppliers over the past 27 years. Bruce at Prime Trees is no exception. Nothing is too much trouble and service delivery is a key component of Bruce’s success. We have received great stock over the past years and Prime Trees can be proud of the continued quality they produce. I can trust that large trees for reasonable pricing are always a given."
	},
	{
		company: "Peninsula Landscaping",
		author: "Que",
		avatar: "/images/nursery/testimonial-peninsula.jpg",
		quote: "Peninsula Landscaping has nothing but great experience dealing with Prime Trees. Excellent sales service and advice, including sending photos just to know what we are getting before delivery. They always deliver trees in good standard and perfect condition. Prime Trees are always on time when delivering and they inform us if they cannot make delivery as agreed on. Their prices are very good."
	},
	{
		company: "Ross McGill Landscaping & Irrigation",
		author: "Susan Whisken",
		avatar: "/images/nursery/testimonial-ross-mcgill.jpg",
		quote: "Prime Trees are always a pleasure to deal with. Friendly service and healthy, well-grown trees. We are confident when we order from them."
	},
	{
		company: "VIP Gardens",
		author: "Janet van der Merwe",
		avatar: "/images/nursery/testimonial-vip-gardens.jpg",
		quote: "During the past few years we, at VIP Gardens, have been working with Bruce Stewart on quite a few corporate landscaping projects. We can say that we have always been satisfied with your services as well as your high quality and good value for money trees. I strongly recommend your company and am looking forward to working with Prime Trees again in the future."
	}
];
var SECTORS = [
	"Landscape Architects",
	"Landscape Contractors",
	"Property Developers",
	"Municipalities",
	"Schools & Campuses",
	"Private Estates (2000L Mature)"
];
function TestimonialsPage() {
	const { openQuoteDrawer } = useQuoteBasket();
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs(Wrapper, {
		className: "py-10 md:py-14",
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
		}), /* @__PURE__ */ jsx("div", {
			className: "grid grid-cols-1 md:grid-cols-2 gap-6",
			children: TESTIMONIALS.map((t) => /* @__PURE__ */ jsxs("figure", {
				className: "flex flex-col justify-between rounded-md border border-nat-line bg-nat-surface p-6 sm:p-8 shadow-[0_2px_12px_rgba(20,37,28,0.04)]",
				children: [/* @__PURE__ */ jsxs("blockquote", {
					className: "text-base text-nat-ink leading-relaxed",
					children: [
						"“",
						t.quote,
						"”"
					]
				}), /* @__PURE__ */ jsxs("figcaption", {
					className: "mt-6 pt-5 border-t border-nat-line flex items-center gap-4",
					children: [/* @__PURE__ */ jsx("img", {
						src: t.avatar,
						alt: t.company,
						loading: "lazy",
						className: "size-12 rounded-full object-cover border border-nat-line shrink-0"
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
						className: "font-serif-display text-base font-semibold text-nat-dark",
						children: t.company
					}), /* @__PURE__ */ jsx("div", {
						className: "text-xs font-medium text-nat-muted",
						children: t.author
					})] })]
				})]
			}, t.company))
		})]
	}), /* @__PURE__ */ jsx("section", {
		className: "bg-nat-dark text-nat-on-dark py-16",
		children: /* @__PURE__ */ jsxs(Wrapper, {
			className: "flex flex-col lg:flex-row lg:items-center justify-between gap-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "max-w-xl",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "nat-eyebrow nat-eyebrow--on-dark mb-2",
						children: "Who We Supply"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "font-serif-display text-3xl font-semibold text-nat-on-dark",
						children: "Trusted across commercial, civic, and residential landscapes."
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-5 flex flex-wrap gap-2",
						children: SECTORS.map((sector) => /* @__PURE__ */ jsx("span", {
							className: "rounded-sm border border-white/20 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-nat-on-dark",
							children: sector
						}, sector))
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-3 shrink-0",
				children: [/* @__PURE__ */ jsxs(Link, {
					href: trees.url(),
					className: "nat-btn nat-btn--on-dark",
					children: [/* @__PURE__ */ jsx("span", { children: "Browse tree directory" }), /* @__PURE__ */ jsx(ArrowRight, {
						className: "size-4",
						"aria-hidden": "true"
					})]
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: openQuoteDrawer,
					className: "nat-btn nat-btn--accent",
					children: "Request a quote"
				})]
			})]
		})
	})] });
}
export { TestimonialsPage as default };
