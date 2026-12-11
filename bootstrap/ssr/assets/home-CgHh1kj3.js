import { Link } from "@inertiajs/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { a as NURSERY_STATS, c as Wrapper, d as availabilityList, m as trees, p as testimonials, s as useQuoteBasket, u as about } from "../ssr.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { t as WatercolorInsetFrame } from "./watercolor-inset-frame-Ck6AZmDg.js";
import { t as FixedBotanicalBg } from "./fixed-botanical-bg-CrtAZS6o.js";
import { Autoplay, Navigation as Navigation$1, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
/* empty css                */
import { t as TestimonialCard } from "./testimonial-card-DdE7w8Nc.js";
// resources/js/components/app/about-teaser-section.tsx
function AboutTeaserSection() {
	return /* @__PURE__ */ jsx("section", {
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
	});
}
// resources/js/components/app/availability-callout-section.tsx
function AvailabilityCalloutSection() {
	return /* @__PURE__ */ jsx("section", {
		className: "bg-nat-surface border-t border-nat-line py-12 md:py-16",
		children: /* @__PURE__ */ jsx(Wrapper, { children: /* @__PURE__ */ jsx(WatercolorInsetFrame, {
			innerClassName: "px-6 py-8 sm:px-9 sm:py-10 md:px-12 md:py-10",
			children: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col md:flex-row md:items-center justify-between gap-6",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-center gap-5 max-w-3xl",
					children: [/* @__PURE__ */ jsx("img", {
						src: "/images/nursery/availability-watercolor-ledger.jpg",
						alt: "Watercolor illustration of a wholesale tree availability ledger",
						loading: "lazy",
						className: "size-24 shrink-0 object-contain mix-blend-multiply brightness-105 contrast-110"
					}), /* @__PURE__ */ jsxs("div", { children: [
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
					] })]
				}), /* @__PURE__ */ jsxs(Link, {
					href: availabilityList.url(),
					className: "nat-btn nat-btn--primary shrink-0",
					children: [/* @__PURE__ */ jsx("span", { children: "Open Availability List" }), /* @__PURE__ */ jsx(ArrowRight, {
						className: "size-4",
						"aria-hidden": "true"
					})]
				})]
			})
		}) })
	});
}
// resources/js/components/app/category-card.tsx
function CategoryCard({ category }) {
	return /* @__PURE__ */ jsxs(Link, {
		href: `${trees.url()}?category=${category.slug}`,
		className: "group flex flex-col bg-nat-surface nat-burned-card border border-nat-line rounded-md overflow-hidden hover:border-nat-green transition-colors",
		children: [/* @__PURE__ */ jsx("div", {
			className: "flex w-full aspect-5/4 items-center justify-center overflow-hidden",
			children: /* @__PURE__ */ jsx("img", {
				src: category.image,
				alt: category.alt,
				loading: "lazy",
				className: "h-full w-full object-cover "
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
				children: [/* @__PURE__ */ jsx("span", { children: "View Category" }), /* @__PURE__ */ jsx(ArrowRight, {
					className: "size-3.5 transition-transform group-hover:translate-x-0.5",
					"aria-hidden": "true"
				})]
			})]
		})]
	});
}
// resources/js/components/app/categories-section.tsx
function CategoriesSection({ categories = [] }) {
	if (categories.length === 0) return null;
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden bg-nat-bg py-16 md:py-24",
		children: [/* @__PURE__ */ jsx(FixedBotanicalBg, { variant: "light" }), /* @__PURE__ */ jsxs(Wrapper, {
			className: "relative z-10",
			children: [/* @__PURE__ */ jsxs("div", {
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
				children: categories.map((category) => /* @__PURE__ */ jsx(CategoryCard, { category }, category.slug))
			})]
		})]
	});
}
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
// resources/js/components/app/proof-stat-band.tsx
function ProofStatBand({ stats = NURSERY_STATS }) {
	return /* @__PURE__ */ jsx("section", {
		className: "border-b border-nat-line bg-nat-surface nat-burned-section",
		children: /* @__PURE__ */ jsx(Wrapper, {
			className: "py-10",
			children: /* @__PURE__ */ jsx("dl", {
				className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8",
				children: stats.map((stat) => /* @__PURE__ */ jsxs("div", {
					className: "border-l-2 border-nat-green/30 pl-4 flex flex-col justify-between gap-3",
					children: [/* @__PURE__ */ jsx("img", {
						src: stat.iconSrc,
						alt: stat.iconAlt,
						loading: "lazy",
						className: "size-24 object-contain mix-blend-multiply"
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
						className: "text-xs font-medium uppercase tracking-[0.08em] text-nat-muted",
						children: stat.label
					}), /* @__PURE__ */ jsx("dd", {
						className: "mt-1 font-serif-display text-2xl sm:text-3xl font-semibold text-nat-dark nat-tabular",
						children: stat.value
					})] })]
				}, stat.label))
			})
		})
	});
}
// resources/js/components/app/testimonials-preview-section.tsx
function TestimonialsPreviewSection({ testimonials: testimonials$1 = [] }) {
	if (testimonials$1.length === 0) return null;
	const isCarousel = testimonials$1.length > 2;
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden bg-nat-dark text-nat-on-dark py-16 md:py-20",
		children: [/* @__PURE__ */ jsx(FixedBotanicalBg, { variant: "dark" }), /* @__PURE__ */ jsxs(Wrapper, {
			className: "relative z-10",
			children: [/* @__PURE__ */ jsxs("div", {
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
			}), isCarousel ? /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ jsx(Swiper, {
						modules: [
							Navigation$1,
							Pagination,
							Autoplay
						],
						spaceBetween: 24,
						slidesPerView: 1,
						loop: true,
						autoplay: {
							delay: 5e3,
							disableOnInteraction: false
						},
						breakpoints: {
							640: { slidesPerView: 2 },
							1024: { slidesPerView: 3 }
						},
						navigation: {
							prevEl: ".testimonials-prev",
							nextEl: ".testimonials-next",
							disabledClass: "opacity-40 pointer-events-none"
						},
						pagination: {
							el: ".testimonials-pagination",
							clickable: true,
							bulletClass: "inline-block size-2.5 rounded-full bg-nat-on-dark/30 cursor-pointer transition-all duration-200 hover:bg-nat-on-dark/60",
							bulletActiveClass: "!bg-nat-accent !w-6"
						},
						children: testimonials$1.map((testimonial) => /* @__PURE__ */ jsx(SwiperSlide, {
							className: "!h-auto flex items-stretch",
							children: /* @__PURE__ */ jsx(TestimonialCard, {
								testimonial,
								variant: "light",
								usePreviewQuote: true
							})
						}, testimonial.id ?? testimonial.company))
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "testimonials-prev absolute top-1/2 left-0 md:-left-6 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-nat-dark/80 text-nat-on-dark ring-1 ring-nat-on-dark/20 hover:bg-nat-dark transition-colors",
						"aria-label": "Previous testimonial",
						children: /* @__PURE__ */ jsx(ArrowLeft, {
							className: "size-4",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "testimonials-next absolute top-1/2 -right-4 md:-right-6 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-nat-dark/80 text-nat-on-dark ring-1 ring-nat-on-dark/20 hover:bg-nat-dark transition-colors",
						"aria-label": "Next testimonial",
						children: /* @__PURE__ */ jsx(ArrowRight, {
							className: "size-4",
							"aria-hidden": "true"
						})
					})
				]
			}), /* @__PURE__ */ jsx("div", { className: "testimonials-pagination mt-8 flex items-center justify-center gap-2" })] }) : /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-6",
				children: testimonials$1.map((testimonial) => /* @__PURE__ */ jsx(TestimonialCard, {
					testimonial,
					variant: "light",
					usePreviewQuote: true
				}, testimonial.id ?? testimonial.company))
			})]
		})]
	});
}
// resources/js/pages/home.tsx
function Home({ categories = [], testimonials = [] }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(Hero, {}),
		/* @__PURE__ */ jsx(ProofStatBand, {}),
		/* @__PURE__ */ jsx(CategoriesSection, { categories }),
		/* @__PURE__ */ jsx(AboutTeaserSection, {}),
		/* @__PURE__ */ jsx(TestimonialsPreviewSection, { testimonials }),
		/* @__PURE__ */ jsx(AvailabilityCalloutSection, {})
	] });
}
export { Home as default };
