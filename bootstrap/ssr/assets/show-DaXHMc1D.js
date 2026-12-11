import { useState } from "react";
import { Link } from "@inertiajs/react";
import { ArrowLeft, Maximize2, Plus } from "lucide-react";
/* empty css                */
import { t as FixedBotanicalBg } from "./fixed-botanical-bg-CrtAZS6o.js";
import { toast } from "sonner";
import { c as Wrapper, m as trees, r as useSiteSettings, s as useQuoteBasket } from "../ssr.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { FreeMode, Thumbs } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { i as formatTreePrice, n as TREE_PLACEHOLDER_IMAGE, t as StockStatusBadge } from "./stock-status-badge-CgKnHFVG.js";
// resources/js/components/app/tree-direct-enquiry-card.tsx
function TreeDirectEnquiryCard({ commonName, botanicalName, initialSize }) {
	const settings = useSiteSettings();
	const [enquirySize, setEnquirySize] = useState(initialSize);
	const [enquiryQuantity, setEnquiryQuantity] = useState(1);
	const [enquiryName, setEnquiryName] = useState("");
	const [enquiryEmail, setEnquiryEmail] = useState("");
	const [enquiryCompany, setEnquiryCompany] = useState("");
	const [enquiryMessage, setEnquiryMessage] = useState(`Hello, I would like to request availability and wholesale pricing for ${commonName} (${botanicalName}).`);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const handleEnquirySubmit = (e) => {
		e.preventDefault();
		if (!enquiryName.trim() || !enquiryEmail.trim()) {
			toast.error("Please fill in your name and email address.");
			return;
		}
		setIsSubmitting(true);
		setTimeout(() => {
			setIsSubmitting(false);
			toast.success(`Quote request for ${commonName} sent. Our Paarl sales team will respond within 1 business day.`);
			setEnquiryName("");
			setEnquiryEmail("");
			setEnquiryCompany("");
			setEnquiryQuantity(1);
		}, 700);
	};
	return /* @__PURE__ */ jsxs("section", {
		"aria-labelledby": "direct-quote-heading",
		className: "rounded-md border border-nat-line bg-nat-surface p-6",
		children: [/* @__PURE__ */ jsxs("h2", {
			id: "direct-quote-heading",
			className: "font-serif-display text-xl font-semibold text-nat-dark mb-4",
			children: ["Enquire about ", commonName]
		}), /* @__PURE__ */ jsxs("form", {
			onSubmit: handleEnquirySubmit,
			className: "space-y-4",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
					children: [
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "tree-enq-size",
							className: "block text-sm font-medium text-nat-ink mb-1",
							children: "Container Size"
						}), /* @__PURE__ */ jsx("input", {
							id: "tree-enq-size",
							type: "text",
							value: enquirySize,
							onChange: (e) => setEnquirySize(e.target.value),
							className: "w-full h-11 rounded-sm border border-nat-line px-3 text-base"
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "tree-enq-qty",
							className: "block text-sm font-medium text-nat-ink mb-1",
							children: "Quantity"
						}), /* @__PURE__ */ jsx("input", {
							id: "tree-enq-qty",
							type: "number",
							min: 1,
							value: enquiryQuantity,
							onChange: (e) => setEnquiryQuantity(Math.max(1, parseInt(e.target.value, 10) || 1)),
							className: "w-full h-11 rounded-sm border border-nat-line px-3 text-base nat-tabular"
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "tree-enq-name",
							className: "block text-sm font-medium text-nat-ink mb-1",
							children: "Your Name *"
						}), /* @__PURE__ */ jsx("input", {
							id: "tree-enq-name",
							type: "text",
							required: true,
							value: enquiryName,
							onChange: (e) => setEnquiryName(e.target.value),
							className: "w-full h-11 rounded-sm border border-nat-line px-3 text-base"
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "tree-enq-email",
							className: "block text-sm font-medium text-nat-ink mb-1",
							children: "Email *"
						}), /* @__PURE__ */ jsx("input", {
							id: "tree-enq-email",
							type: "email",
							required: true,
							value: enquiryEmail,
							onChange: (e) => setEnquiryEmail(e.target.value),
							className: "w-full h-11 rounded-sm border border-nat-line px-3 text-base"
						})] })
					]
				}),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
					htmlFor: "tree-enq-company",
					className: "block text-sm font-medium text-nat-ink mb-1",
					children: "Company / Practice"
				}), /* @__PURE__ */ jsx("input", {
					id: "tree-enq-company",
					type: "text",
					value: enquiryCompany,
					onChange: (e) => setEnquiryCompany(e.target.value),
					className: "w-full h-11 rounded-sm border border-nat-line px-3 text-base"
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
					htmlFor: "tree-enq-msg",
					className: "block text-sm font-medium text-nat-ink mb-1",
					children: "Message"
				}), /* @__PURE__ */ jsx("textarea", {
					id: "tree-enq-msg",
					rows: 3,
					value: enquiryMessage,
					onChange: (e) => setEnquiryMessage(e.target.value),
					className: "w-full rounded-sm border border-nat-line p-3 text-base"
				})] }),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2",
					children: [/* @__PURE__ */ jsxs("span", {
						className: "text-xs text-nat-muted",
						children: ["Response within 1 business day · ", settings.phone]
					}), /* @__PURE__ */ jsx("button", {
						type: "submit",
						disabled: isSubmitting,
						className: "nat-btn nat-btn--primary",
						children: isSubmitting ? "Sending..." : "Send enquiry"
					})]
				})
			]
		})]
	});
}
// resources/js/components/app/tree-gallery-section.tsx
function TreeGallerySection({ images, commonName, botanicalName, activeImageIndex, onActiveImageChange, onOpenLightbox }) {
	const [thumbsSwiper, setThumbsSwiper] = useState(null);
	const [mainSwiper, setMainSwiper] = useState(null);
	return /* @__PURE__ */ jsxs("div", {
		className: "lg:col-span-6 space-y-3",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "relative overflow-hidden rounded-md border border-nat-line bg-nat-surface-alt aspect-[4/3]",
			children: [/* @__PURE__ */ jsx(Swiper, {
				spaceBetween: 0,
				thumbs: { swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null },
				modules: [FreeMode, Thumbs],
				onSwiper: setMainSwiper,
				onSlideChange: (s) => onActiveImageChange(s.activeIndex),
				className: "h-full w-full",
				children: images.map((img, idx) => /* @__PURE__ */ jsx(SwiperSlide, { children: /* @__PURE__ */ jsx("img", {
					src: img.large || img.original,
					alt: `${commonName} (${botanicalName}) specimen ${idx + 1}`,
					className: "h-full w-full object-cover"
				}) }, idx))
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: onOpenLightbox,
				"aria-label": "Open full-screen image",
				className: "absolute bottom-3 right-3 z-10 flex size-10 items-center justify-center rounded-sm bg-nat-dark/80 text-nat-on-dark hover:bg-nat-dark",
				children: /* @__PURE__ */ jsx(Maximize2, { className: "size-4" })
			})]
		}), images.length > 1 && /* @__PURE__ */ jsx(Swiper, {
			onSwiper: setThumbsSwiper,
			spaceBetween: 10,
			slidesPerView: 4,
			freeMode: true,
			watchSlidesProgress: true,
			modules: [FreeMode, Thumbs],
			className: "w-full",
			children: images.map((img, idx) => /* @__PURE__ */ jsx(SwiperSlide, { children: /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => mainSwiper?.slideTo(idx),
				className: `block w-full aspect-[4/3] overflow-hidden rounded-sm border-2 transition-colors ${activeImageIndex === idx ? "border-nat-green" : "border-transparent opacity-70 hover:opacity-100"}`,
				children: /* @__PURE__ */ jsx("img", {
					src: img.thumb || img.card,
					alt: "",
					className: "h-full w-full object-cover"
				})
			}) }, idx))
		})]
	});
}
// resources/js/components/app/tree-lightbox-modal.tsx
function TreeLightboxModal({ isOpen, images, commonName, initialSlide, onClose }) {
	const slides = images.map((img, idx) => ({
		src: img.original || img.large,
		alt: `${commonName} full view ${idx + 1}`
	}));
	return /* @__PURE__ */ jsx(Lightbox, {
		open: isOpen,
		close: onClose,
		index: initialSlide,
		slides,
		plugins: [Zoom],
		carousel: { finite: images.length <= 1 },
		styles: { root: {
			"--yarl__portal_zindex": 9999,
			"--yarl__color_backdrop": "rgba(20, 37, 28, 0.95)"
		} }
	});
}
// resources/js/components/app/tree-specs-card.tsx
function TreeSpecsCard({ specs }) {
	if (specs.length === 0) return null;
	return /* @__PURE__ */ jsxs("section", {
		"aria-labelledby": "specs-heading",
		children: [/* @__PURE__ */ jsx("h2", {
			id: "specs-heading",
			className: "font-serif-display text-xl font-semibold text-nat-dark mb-3",
			children: "Botanical specifications"
		}), /* @__PURE__ */ jsx("dl", {
			className: "grid grid-cols-2 sm:grid-cols-3 gap-4 rounded-md border border-nat-line bg-nat-surface p-5",
			children: specs.map((spec) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
				className: "text-xs uppercase tracking-wider text-nat-muted",
				children: spec.label
			}), /* @__PURE__ */ jsx("dd", {
				className: "mt-1 text-sm font-medium text-nat-ink nat-tabular",
				children: spec.value
			})] }, spec.label))
		})]
	});
}
// resources/js/components/app/tree-stock-table-card.tsx
function TreeStockTableCard({ stock, onAddToBasket, onOpenQuoteDrawer }) {
	return /* @__PURE__ */ jsxs("section", {
		"aria-labelledby": "stock-heading",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-center justify-between mb-3",
			children: [/* @__PURE__ */ jsx("h2", {
				id: "stock-heading",
				className: "font-serif-display text-xl font-semibold text-nat-dark",
				children: "Container sizes & stock"
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: onOpenQuoteDrawer,
				className: "text-xs font-semibold text-nat-green hover:underline",
				children: "View quote basket"
			})]
		}), stock.length > 0 ? /* @__PURE__ */ jsx("div", {
			className: "rounded-md border border-nat-line bg-nat-surface overflow-hidden",
			children: /* @__PURE__ */ jsxs("table", {
				className: "cat-table",
				children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
					/* @__PURE__ */ jsx("th", {
						scope: "col",
						children: "Container"
					}),
					/* @__PURE__ */ jsx("th", {
						scope: "col",
						children: "Qty"
					}),
					/* @__PURE__ */ jsx("th", {
						scope: "col",
						children: "Status"
					}),
					/* @__PURE__ */ jsx("th", {
						scope: "col",
						children: "Wholesale"
					}),
					/* @__PURE__ */ jsx("th", {
						scope: "col",
						className: "text-right",
						children: "Action"
					})
				] }) }), /* @__PURE__ */ jsx("tbody", { children: stock.map((s) => /* @__PURE__ */ jsxs("tr", { children: [
					/* @__PURE__ */ jsx("td", {
						className: "font-semibold text-nat-dark",
						children: s.container_size
					}),
					/* @__PURE__ */ jsx("td", { children: s.quantity.toLocaleString() }),
					/* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(StockStatusBadge, {
						isAvailable: s.is_available,
						quantity: s.quantity
					}) }),
					/* @__PURE__ */ jsx("td", { children: formatTreePrice(s.price) }),
					/* @__PURE__ */ jsx("td", {
						className: "text-right",
						children: /* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => onAddToBasket(s.container_size),
							className: "inline-flex items-center gap-1 rounded-sm border border-nat-green px-2.5 py-1.5 text-xs font-semibold text-nat-green hover:bg-nat-green hover:text-nat-on-dark transition-colors",
							children: [/* @__PURE__ */ jsx(Plus, {
								className: "size-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "Add" })]
						})
					})
				] }, s.id)) })]
			})
		}) : /* @__PURE__ */ jsx("div", {
			className: "rounded-md border border-nat-line bg-nat-surface p-4 text-sm text-nat-muted",
			children: "Stock sizes are available on request. Contact our sales team below."
		})]
	});
}
// resources/js/pages/trees/show.tsx
function TreeShowPage({ tree }) {
	const { addItem, openQuoteDrawer } = useQuoteBasket();
	const [activeImageIndex, setActiveImageIndex] = useState(0);
	const [isLightboxOpen, setIsLightboxOpen] = useState(false);
	const images = tree.image_urls && tree.image_urls.length > 0 ? tree.image_urls : [{
		original: TREE_PLACEHOLDER_IMAGE,
		large: TREE_PLACEHOLDER_IMAGE,
		thumb: TREE_PLACEHOLDER_IMAGE,
		card: TREE_PLACEHOLDER_IMAGE
	}];
	const availableSizes = (tree.stock || []).filter((s) => s.is_available);
	const initialSize = availableSizes.length > 0 ? availableSizes[0].container_size : tree.stock?.length > 0 ? tree.stock[0].container_size : "100L";
	const handleAddToBasket = (containerSize) => {
		addItem({
			treeId: tree.id,
			commonName: tree.common_name,
			botanicalName: tree.botanical_name,
			slug: tree.slug,
			containerSize,
			quantity: 1,
			imageUrl: images[0]?.thumb
		});
	};
	const specs = [
		{
			label: "Mature Height",
			value: tree.mature_height
		},
		{
			label: "Mature Width",
			value: tree.mature_width
		},
		{
			label: "Growth Rate",
			value: tree.growth_rate
		},
		{
			label: "Water Requirement",
			value: tree.water_requirement
		},
		{
			label: "Frost Tolerance",
			value: tree.frost_tolerance
		},
		{
			label: "Drought Tolerance",
			value: tree.drought_tolerance
		},
		{
			label: "Flower Colour",
			value: tree.flower_colour
		},
		{
			label: "Flowering Season",
			value: tree.flowering_season
		}
	].filter((s) => Boolean(s.value));
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden bg-nat-bg",
		children: [/* @__PURE__ */ jsx(FixedBotanicalBg, { variant: "light" }), /* @__PURE__ */ jsxs(Wrapper, {
			className: "relative z-10 py-10 md:py-14",
			children: [
				/* @__PURE__ */ jsx("nav", {
					"aria-label": "Breadcrumb",
					className: "mb-8",
					children: /* @__PURE__ */ jsxs(Link, {
						href: trees.url(),
						className: "inline-flex items-center gap-2 text-sm font-medium text-nat-green hover:underline",
						children: [/* @__PURE__ */ jsx(ArrowLeft, {
							className: "size-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ jsx("span", { children: "Back to Trees Directory" })]
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-6 space-y-6",
						children: [/* @__PURE__ */ jsx(TreeGallerySection, {
							images,
							commonName: tree.common_name,
							botanicalName: tree.botanical_name,
							activeImageIndex,
							onActiveImageChange: setActiveImageIndex,
							onOpenLightbox: () => setIsLightboxOpen(true)
						}), tree.fun_fact && /* @__PURE__ */ jsxs("div", {
							className: "rounded-md border border-nat-line bg-nat-surface nat-burned-card px-5 py-4 text-sm text-nat-ink",
							children: [/* @__PURE__ */ jsxs("span", {
								className: "font-semibold text-nat-green-deep",
								children: ["Fun fact:", " "]
							}), /* @__PURE__ */ jsx("span", {
								className: "text-nat-muted leading-relaxed",
								children: tree.fun_fact
							})]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-6 space-y-8",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap items-center gap-2 mb-3",
									children: [
										tree.categories?.map((cat) => /* @__PURE__ */ jsx("span", {
											className: "nat-eyebrow",
											children: cat.name
										}, cat.id)),
										/* @__PURE__ */ jsx("span", {
											className: "inline-flex items-center rounded-sm bg-nat-green-soft px-2.5 py-0.5 text-xs font-medium text-nat-green-deep",
											children: tree.is_evergreen ? "Evergreen" : "Deciduous"
										}),
										tree.is_indigenous && /* @__PURE__ */ jsx("span", {
											className: "inline-flex items-center rounded-sm bg-nat-surface-alt px-2.5 py-0.5 text-xs font-medium text-nat-ink",
											children: "Indigenous"
										})
									]
								}),
								/* @__PURE__ */ jsx("h1", {
									className: "font-serif-display text-3xl sm:text-5xl font-semibold tracking-tight text-nat-dark",
									children: tree.common_name
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1.5 text-lg italic text-nat-muted",
									children: tree.botanical_name
								}),
								(tree.description || tree.short_description) && /* @__PURE__ */ jsx("p", {
									className: "mt-4 text-base text-nat-muted leading-relaxed",
									children: tree.description || tree.short_description
								})
							] }),
							/* @__PURE__ */ jsx(TreeStockTableCard, {
								stock: tree.stock || [],
								onAddToBasket: handleAddToBasket,
								onOpenQuoteDrawer: openQuoteDrawer
							}),
							/* @__PURE__ */ jsx(TreeSpecsCard, { specs }),
							/* @__PURE__ */ jsx(TreeDirectEnquiryCard, {
								commonName: tree.common_name,
								botanicalName: tree.botanical_name,
								initialSize
							})
						]
					})]
				}),
				/* @__PURE__ */ jsx(TreeLightboxModal, {
					isOpen: isLightboxOpen,
					images,
					commonName: tree.common_name,
					initialSlide: activeImageIndex,
					onClose: () => setIsLightboxOpen(false)
				})
			]
		})]
	});
}
export { TreeShowPage as default };
