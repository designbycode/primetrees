import { Link } from "@inertiajs/react";
import { t as FixedBotanicalBg } from "./fixed-botanical-bg-CrtAZS6o.js";
import { a as NURSERY_STATS, c as Wrapper, d as availabilityList, h as visit, s as useQuoteBasket } from "../ssr.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { t as PageHeader } from "./page-header-DfyncVXP.js";
import { ArrowRight } from "lucide-react";
// resources/js/components/app/mistico-story-section.tsx
var ABOUT_STATS = NURSERY_STATS.slice(0, 4);
function MisticoStorySection() {
	return /* @__PURE__ */ jsxs("div", {
		className: "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center",
		children: [/* @__PURE__ */ jsx("div", {
			className: "lg:col-span-6",
			children: /* @__PURE__ */ jsx("div", {
				className: "overflow-hidden rounded-md border border-nat-line bg-nat-surface-alt nat-burned-card aspect-[4/3]",
				children: /* @__PURE__ */ jsx("img", {
					src: "/images/nursery/hero-nursery.jpg",
					alt: "Rows of wholesale trees growing at Mistico Farm in Paarl",
					className: "h-full w-full object-cover"
				})
			})
		}), /* @__PURE__ */ jsxs("div", {
			className: "lg:col-span-6 space-y-5",
			children: [
				/* @__PURE__ */ jsx("p", {
					className: "nat-eyebrow",
					children: "Mistico Farm, Paarl"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-nat-dark",
					children: "Over 80,000 mature trees growing in prime Winelands conditions."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "space-y-4 text-base text-nat-muted leading-relaxed",
					children: [/* @__PURE__ */ jsx("p", { children: "Prime Trees produces and supplies quality trees and shrubs in large volumes of the same specimen and consistency, from 100L up to 2000L, to landscape architects, contractors, property developers, schools, and municipalities at wholesale prices, as well as 2000L mature trees directly to the public." }), /* @__PURE__ */ jsx("p", { children: "Visitors are welcome at the farm nursery to take a tour of the facilities, tag matching specimens for upcoming developments, or browse our extensive range of trees on offer." })]
				}),
				/* @__PURE__ */ jsx("dl", {
					className: "grid grid-cols-2 gap-x-6 gap-y-5 pt-5 border-t border-nat-line",
					children: ABOUT_STATS.map((s) => /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("img", {
							src: s.iconSrc,
							alt: s.iconAlt,
							loading: "lazy",
							className: "size-11 shrink-0 object-contain mix-blend-multiply brightness-105 contrast-110"
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dd", {
							className: "font-serif-display text-xl leading-tight font-semibold text-nat-dark nat-tabular",
							children: s.value
						}), /* @__PURE__ */ jsx("dt", {
							className: "mt-0.5 text-xs text-nat-muted",
							children: s.label
						})] })]
					}, s.label))
				})
			]
		})]
	});
}
// resources/js/components/app/sali-accreditation-section.tsx
function SaliAccreditationSection() {
	return /* @__PURE__ */ jsx("section", {
		className: "bg-nat-bg nat-burned-section py-14 md:py-16",
		children: /* @__PURE__ */ jsxs(Wrapper, {
			className: "flex flex-col md:flex-row md:items-center justify-between gap-6 sali-wipe",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-5",
				children: [/* @__PURE__ */ jsx("img", {
					src: "/images/nursery/sali-badge.png",
					alt: "SALI Member",
					className: "h-14 w-auto rounded-sm bg-nat-dark p-2 shrink-0",
					loading: "lazy"
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "font-serif-display text-2xl font-semibold text-nat-dark",
					children: "Proud member of SALI"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-sm text-nat-muted",
					children: "South African Landscaping Institute, committed to consistent nursery standards and reliable supply."
				})] })]
			}), /* @__PURE__ */ jsxs(Link, {
				href: availabilityList.url(),
				className: "nat-btn nat-btn--primary shrink-0 sali-cta",
				children: [/* @__PURE__ */ jsx("span", { children: "View availability list" }), /* @__PURE__ */ jsx(ArrowRight, {
					className: "size-4 sali-cta-arrow",
					"aria-hidden": "true"
				})]
			})]
		})
	});
}
// resources/js/components/app/wholesale-pillars-section.tsx
var PILLARS = [
	{
		iconSrc: "/images/nursery/pillar-watercolor-uniformity.jpg",
		iconAlt: "Watercolor illustration of a specimen shade tree inside a botanical wreath",
		eyebrow: "Uniformity",
		title: "Quality & Uniformity",
		body: "Renowned for excellent service levels, consistent supply, and on-time delivery. Since its establishment in 2014, Prime Trees has grown into a leading producer of wholesale tree stock, from small trees and shrubs to huge 2000L specimens, with quality and uniformity guaranteed."
	},
	{
		iconSrc: "/images/nursery/pillar-watercolor-horticulture.jpg",
		iconAlt: "Watercolor illustration of a sprouting tree branch emerging from terracotta soil",
		eyebrow: "Horticulture",
		title: "Passionate About Trees",
		body: "Prime Trees was founded by Bruce Stewart, a passionate, expert horticulturalist who understands the complexities of producing sustainable, top-grade trees of all sizes and for all applications. With over 25 years of experience, Bruce’s attention to detail is unsurpassed."
	},
	{
		iconSrc: "/images/nursery/pillar-watercolor-logistics.jpg",
		iconAlt: "Watercolor illustration of a flatbed nursery delivery truck carrying a specimen tree",
		eyebrow: "Logistics",
		title: "On-time Service Delivery",
		body: "Prime Trees offers an end-to-end tree transportation and delivery service that sees trees carefully moved from our Paarl nursery and delivered exactly where they need to be, on schedule and in prime condition."
	}
];
function WholesalePillarsSection() {
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden bg-nat-surface nat-burned-section border-y border-nat-line py-16 md:py-20",
		children: [/* @__PURE__ */ jsx(FixedBotanicalBg, { variant: "light" }), /* @__PURE__ */ jsxs(Wrapper, {
			className: "relative z-10",
			children: [/* @__PURE__ */ jsx("div", {
				className: "max-w-2xl mb-10",
				children: /* @__PURE__ */ jsx("h2", {
					className: "font-serif-display text-3xl text-balance sm:text-4xl font-semibold tracking-tight text-nat-dark",
					children: "Why trade buyers partner with Prime Trees"
				})
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7",
				children: PILLARS.map((pillar) => /* @__PURE__ */ jsxs("article", {
					className: "flex flex-col rounded-lg border border-nat-line border-t-[3px] border-t-nat-accent bg-nat-bg nat-burned-card p-7",
					children: [
						/* @__PURE__ */ jsx("img", {
							src: pillar.iconSrc,
							alt: pillar.iconAlt,
							loading: "lazy",
							className: "mb-5 size-22 object-contain mix-blend-multiply"
						}),
						/* @__PURE__ */ jsx("h3", {
							className: "font-serif-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-balance text-nat-dark",
							children: pillar.title
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-3 text-[15px] leading-[1.65] text-pretty text-nat-muted",
							children: pillar.body
						})
					]
				}, pillar.title))
			})]
		})]
	});
}
// resources/js/pages/about.tsx
function AboutPage() {
	const { openQuoteDrawer } = useQuoteBasket();
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsxs("section", {
			className: "relative overflow-hidden bg-nat-bg",
			children: [/* @__PURE__ */ jsx(FixedBotanicalBg, { variant: "light" }), /* @__PURE__ */ jsxs(Wrapper, {
				className: "relative py-10 md:py-14",
				children: [/* @__PURE__ */ jsx(PageHeader, {
					badgeText: "Wholesale Nursery · Est. 2014",
					title: "About Prime Trees",
					description: "Nestled between the picturesque mountain ranges of the Paarl region is Mistico Farm, home to over 20 hectares of uniform shade, ornamental, indigenous, and exotic trees.",
					actions: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Link, {
						href: visit.url(),
						className: "nat-btn nat-btn--primary",
						children: "Schedule a nursery tour"
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: openQuoteDrawer,
						className: "nat-btn nat-btn--secondary",
						children: "Request a quote"
					})] })
				}), /* @__PURE__ */ jsx(MisticoStorySection, {})]
			})]
		}),
		/* @__PURE__ */ jsx(WholesalePillarsSection, {}),
		/* @__PURE__ */ jsx(SaliAccreditationSection, {})
	] });
}
export { AboutPage as default };
