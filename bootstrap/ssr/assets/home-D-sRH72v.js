import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import { a as availabilityList, c as trees, i as about, n as Wrapper, s as testimonials, t as useQuoteBasket } from "../ssr.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// resources/js/components/app/hero.tsx
function Hero() {
	const { openQuoteDrawer } = useQuoteBasket();
	return /* @__PURE__ */ jsxs("section", {
		className: "relative w-full overflow-hidden bg-nat-dark text-nat-on-dark",
		children: [
			/* @__PURE__ */ jsx("img", {
				src: "/images/nursery/hero-nursery.jpg",
				alt: "Rows of mature wholesale trees growing at Prime Trees Nursery in Paarl",
				className: "absolute inset-0 h-full w-full object-cover object-center",
				fetchPriority: "high"
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "absolute inset-0 bg-gradient-to-r from-nat-dark/92 via-nat-dark/75 to-nat-dark/40"
			}),
			/* @__PURE__ */ jsx(Wrapper, {
				className: "relative z-10 py-20 sm:py-28 lg:py-36",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "nat-eyebrow nat-eyebrow--on-dark mb-4",
							children: "Paarl Wholesale Tree Nursery · Est. 2014"
						}),
						/* @__PURE__ */ jsx("h1", {
							className: "font-serif-display font-medium tracking-[-0.02em] leading-[1.06] text-nat-on-dark",
							style: { fontSize: "clamp(2.5rem, 5.4vw, 4.5rem)" },
							children: "Wholesale trees in bulk quantities, grown for landscapes."
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-5 text-base sm:text-lg text-nat-on-dark/90 leading-relaxed max-w-2xl",
							children: "Prime Trees produces and supplies uniform, top-grade trees and shrubs from 100L to 2000L for landscape architects, contractors, property developers, schools, and municipalities, as well as 2000L mature trees to the public."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-8 flex flex-wrap items-center gap-4",
							children: [/* @__PURE__ */ jsxs(Link, {
								href: availabilityList.url(),
								className: "nat-btn nat-btn--accent",
								children: [/* @__PURE__ */ jsx("span", { children: "View availability" }), /* @__PURE__ */ jsx(ArrowRight, {
									className: "size-4",
									"aria-hidden": "true"
								})]
							}), /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: openQuoteDrawer,
								className: "nat-btn nat-btn--on-dark",
								children: "Request a quote"
							})]
						})
					]
				})
			})
		]
	});
}
// resources/js/pages/home.tsx
var STATS = [
	{
		value: "2014",
		label: "Established in Paarl"
	},
	{
		value: "20+ ha",
		label: "Mistico Farm nursery"
	},
	{
		value: "80,000+",
		label: "Mature trees in stock"
	},
	{
		value: "100L–2000L",
		label: "Container sizes"
	},
	{
		value: "25+ yrs",
		label: "Horticultural expertise"
	}
];
var CATEGORIES = [
	{
		name: "Evergreen Trees",
		slug: "evergreen",
		subtitle: "Year-round foliage & screening",
		image: "/images/nursery/cat-evergreen.jpg",
		alt: "Outeniqua Yellowwood (Afrocarpus falcatus) 2000L evergreen tree at Prime Trees"
	},
	{
		name: "Deciduous Trees",
		slug: "deciduous",
		subtitle: "Seasonal canopy & autumn colour",
		image: "/images/nursery/cat-deciduous.jpg",
		alt: "Common Coral Tree (Erythrina lysistemon) 500L deciduous tree at Prime Trees"
	},
	{
		name: "Indigenous Trees",
		slug: "indigenous",
		subtitle: "Water-wise South African natives",
		image: "/images/nursery/cat-indigenous.jpg",
		alt: "Indigenous South African trees grown in bulk at Prime Trees"
	},
	{
		name: "Exotic Trees",
		slug: "exotic",
		subtitle: "Architectural & specimen varieties",
		image: "/images/nursery/cat-exotic.jpg",
		alt: "Silk Floss Tree (Chorisia speciosa) 500L exotic specimen tree"
	},
	{
		name: "Flowering Trees",
		slug: "flowering",
		subtitle: "Spring blossom & feature accents",
		image: "/images/nursery/cat-flowering.jpg",
		alt: "Canada Plum (Prunus nigra) 250L flowering tree at Prime Trees"
	}
];
var FEATURED_TESTIMONIALS = [{
	company: "Alan Dawson Gardens",
	author: "Alan Dawson",
	avatar: "/images/nursery/testimonial-alan-dawson.jpg",
	quote: "In Prime Trees, we have found an incredible partner that delivers on all levels all the time. The trees we receive on-site are always of an incredible standard and quality."
}, {
	company: "Paarman Landscapes",
	author: "Clayton Laue",
	avatar: "/images/nursery/testimonial-paarman.jpg",
	quote: "Nothing is too much trouble and service delivery is a key component of Bruce’s success. Large trees for reasonable pricing are always a given."
}];
function Home() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(Hero, {}),
		/* @__PURE__ */ jsx("section", {
			className: "border-b border-nat-line bg-nat-surface",
			children: /* @__PURE__ */ jsx(Wrapper, {
				className: "py-10",
				children: /* @__PURE__ */ jsx("dl", {
					className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8",
					children: STATS.map((stat) => /* @__PURE__ */ jsxs("div", {
						className: "border-l-2 border-nat-green/30 pl-4",
						children: [/* @__PURE__ */ jsx("dt", {
							className: "text-xs font-medium uppercase tracking-[0.08em] text-nat-muted",
							children: stat.label
						}), /* @__PURE__ */ jsx("dd", {
							className: "mt-1 font-serif-display text-2xl sm:text-3xl font-semibold text-nat-dark nat-tabular",
							children: stat.value
						})]
					}, stat.label))
				})
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-nat-bg py-16 md:py-24",
			children: /* @__PURE__ */ jsxs(Wrapper, { children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "max-w-2xl",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "nat-eyebrow mb-2.5",
							children: "Tree Collections"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-nat-dark",
							children: "View our trees by category"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-3 text-base text-nat-muted leading-relaxed",
							children: "Browse our wholesale range from 100L container stock to mature 2000L specimen trees."
						})
					]
				}), /* @__PURE__ */ jsxs(Link, {
					href: trees.url(),
					className: "nat-btn nat-btn--secondary shrink-0",
					children: [/* @__PURE__ */ jsx("span", { children: "View full directory" }), /* @__PURE__ */ jsx(ArrowRight, {
						className: "size-4",
						"aria-hidden": "true"
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5",
				children: CATEGORIES.map((category) => /* @__PURE__ */ jsxs(Link, {
					href: `${trees.url()}?category=${category.slug}`,
					className: "group flex flex-col bg-nat-surface border border-nat-line rounded-md overflow-hidden hover:border-nat-green transition-colors shadow-[0_2px_10px_rgba(20,37,28,0.04)]",
					children: [/* @__PURE__ */ jsx("div", {
						className: "aspect-[4/3] w-full overflow-hidden bg-nat-surface-alt",
						children: /* @__PURE__ */ jsx("img", {
							src: category.image,
							alt: category.alt,
							loading: "lazy",
							className: "h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "p-4 flex flex-col flex-1 justify-between",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
							className: "font-serif-display text-lg font-semibold text-nat-dark group-hover:text-nat-green transition-colors",
							children: category.name
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-xs text-nat-muted",
							children: category.subtitle
						})] }), /* @__PURE__ */ jsxs("span", {
							className: "mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-nat-green",
							children: [/* @__PURE__ */ jsx("span", { children: "View gallery" }), /* @__PURE__ */ jsx(ArrowRight, {
								className: "size-3.5 transition-transform group-hover:translate-x-0.5",
								"aria-hidden": "true"
							})]
						})]
					})]
				}, category.slug))
			})] })
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-nat-surface-alt border-y border-nat-line py-16 md:py-20",
			children: /* @__PURE__ */ jsxs(Wrapper, {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-10 items-center",
				children: [/* @__PURE__ */ jsx("div", {
					className: "lg:col-span-6",
					children: /* @__PURE__ */ jsx("div", {
						className: "overflow-hidden rounded-md border border-nat-line bg-nat-surface aspect-[4/3] shadow-[0_6px_24px_rgba(20,37,28,0.08)]",
						children: /* @__PURE__ */ jsx("img", {
							src: "/images/nursery/hero-nursery.jpg",
							alt: "Prime Trees 20-hectare nursery at Mistico Farm in Paarl",
							loading: "lazy",
							className: "h-full w-full object-cover"
						})
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-6 space-y-4",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "nat-eyebrow",
							children: "About Prime Trees"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-nat-dark",
							children: "20 hectares of uniform wholesale stock at Mistico Farm, Paarl."
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-base text-nat-muted leading-relaxed",
							children: "Founded in 2014 by horticulturalist Bruce Stewart, Prime Trees grows more than 80,000 mature shade, ornamental, indigenous, and exotic trees with end-to-end flatbed and crane delivery."
						}),
						/* @__PURE__ */ jsx("div", {
							className: "pt-2",
							children: /* @__PURE__ */ jsxs(Link, {
								href: about.url(),
								className: "nat-btn nat-btn--primary",
								children: [/* @__PURE__ */ jsx("span", { children: "Read our story & standards" }), /* @__PURE__ */ jsx(ArrowRight, {
									className: "size-4",
									"aria-hidden": "true"
								})]
							})
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-nat-dark text-nat-on-dark py-16 md:py-20",
			children: /* @__PURE__ */ jsxs(Wrapper, { children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
					className: "nat-eyebrow nat-eyebrow--on-dark mb-2",
					children: "Trade Proof"
				}), /* @__PURE__ */ jsx("h2", {
					className: "font-serif-display text-3xl sm:text-4xl font-semibold text-nat-on-dark",
					children: "Trusted by Western Cape landscapers"
				})] }), /* @__PURE__ */ jsxs(Link, {
					href: testimonials.url(),
					className: "nat-btn nat-btn--on-dark shrink-0",
					children: [/* @__PURE__ */ jsx("span", { children: "Read all testimonials" }), /* @__PURE__ */ jsx(ArrowRight, {
						className: "size-4",
						"aria-hidden": "true"
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-6",
				children: FEATURED_TESTIMONIALS.map((t) => /* @__PURE__ */ jsxs("figure", {
					className: "flex flex-col justify-between rounded-md border border-white/15 bg-white/[0.04] p-6",
					children: [/* @__PURE__ */ jsxs("blockquote", {
						className: "text-base text-nat-on-dark/90 leading-relaxed",
						children: [
							"“",
							t.quote,
							"”"
						]
					}), /* @__PURE__ */ jsxs("figcaption", {
						className: "mt-6 pt-4 border-t border-white/10 flex items-center gap-3.5",
						children: [/* @__PURE__ */ jsx("img", {
							src: t.avatar,
							alt: t.company,
							loading: "lazy",
							className: "size-11 rounded-full object-cover border border-white/20 shrink-0"
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
							className: "text-sm font-semibold text-nat-on-dark",
							children: t.company
						}), /* @__PURE__ */ jsx("div", {
							className: "text-xs text-nat-on-dark-muted",
							children: t.author
						})] })]
					})]
				}, t.company))
			})] })
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-nat-surface border-t border-nat-line py-14 md:py-16",
			children: /* @__PURE__ */ jsxs(Wrapper, {
				className: "flex flex-col md:flex-row md:items-center justify-between gap-6",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "max-w-2xl",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "nat-eyebrow nat-eyebrow--accent mb-2",
							children: "Live Wholesale Stock"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "font-serif-display text-2xl sm:text-3xl font-semibold text-nat-dark",
							children: "Need current container quantities and sizes?"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-2 text-sm sm:text-base text-nat-muted",
							children: "Search our live availability list by species, container volume, and stock status, or download a CSV copy for your tender schedule."
						})
					]
				}), /* @__PURE__ */ jsxs(Link, {
					href: availabilityList.url(),
					className: "nat-btn nat-btn--primary shrink-0",
					children: [/* @__PURE__ */ jsx("span", { children: "Open Availability List" }), /* @__PURE__ */ jsx(ArrowRight, {
						className: "size-4",
						"aria-hidden": "true"
					})]
				})]
			})
		})
	] });
}
export { Home as default };
