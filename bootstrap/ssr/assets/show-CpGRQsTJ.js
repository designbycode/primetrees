import { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Thumbs } from "swiper/modules";
import { c as trees, n as Wrapper, t as useQuoteBasket } from "../ssr.js";
import { t as StockStatusBadge } from "./stock-status-badge-BRA531Zh.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/pages/trees/show.tsx
function TreeShowPage({ tree }) {
	const { addItem, openQuoteDrawer } = useQuoteBasket();
	const [activeImageIndex, setActiveImageIndex] = useState(0);
	const [thumbsSwiper, setThumbsSwiper] = useState(null);
	const [isLightboxOpen, setIsLightboxOpen] = useState(false);
	const [mainSwiper, setMainSwiper] = useState(null);
	const [lightboxSwiper, setLightboxSwiper] = useState(null);
	useEffect(() => {
		if (!isLightboxOpen) return;
		document.body.style.overflow = "hidden";
		const handleKeyDown = (e) => {
			if (e.key === "Escape") setIsLightboxOpen(false);
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [isLightboxOpen]);
	const images = tree.image_urls && tree.image_urls.length > 0 ? tree.image_urls : [{
		original: "/images/tree-placeholder.jpg",
		large: "/images/tree-placeholder.jpg",
		thumb: "/images/tree-placeholder.jpg",
		card: "/images/tree-placeholder.jpg"
	}];
	const availableSizes = (tree.stock || []).filter((s) => s.is_available);
	const initialSize = availableSizes.length > 0 ? availableSizes[0].container_size : tree.stock?.length > 0 ? tree.stock[0].container_size : "100L";
	const [enquirySize, setEnquirySize] = useState(initialSize);
	const [enquiryQuantity, setEnquiryQuantity] = useState(1);
	const [enquiryName, setEnquiryName] = useState("");
	const [enquiryEmail, setEnquiryEmail] = useState("");
	const [enquiryCompany, setEnquiryCompany] = useState("");
	const [enquiryMessage, setEnquiryMessage] = useState(`Hello, I would like to request availability and wholesale pricing for ${tree.common_name} (${tree.botanical_name}).`);
	const [isSubmitting, setIsSubmitting] = useState(false);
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
	const handleEnquirySubmit = (e) => {
		e.preventDefault();
		if (!enquiryName.trim() || !enquiryEmail.trim()) {
			toast.error("Please fill in your name and email address.");
			return;
		}
		setIsSubmitting(true);
		setTimeout(() => {
			setIsSubmitting(false);
			toast.success(`Quote request for ${tree.common_name} sent. Our Paarl sales team will respond within 1 business day.`);
			setEnquiryName("");
			setEnquiryEmail("");
			setEnquiryCompany("");
			setEnquiryQuantity(1);
		}, 700);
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
	return /* @__PURE__ */ jsxs(Wrapper, {
		className: "py-10 md:py-14",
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
					className: "lg:col-span-6 space-y-3",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "relative overflow-hidden rounded-md border border-nat-line bg-nat-surface-alt aspect-[4/3]",
						children: [/* @__PURE__ */ jsx(Swiper, {
							spaceBetween: 0,
							thumbs: { swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null },
							modules: [FreeMode, Thumbs],
							onSwiper: setMainSwiper,
							onSlideChange: (s) => setActiveImageIndex(s.activeIndex),
							className: "h-full w-full",
							children: images.map((img, idx) => /* @__PURE__ */ jsx(SwiperSlide, { children: /* @__PURE__ */ jsx("img", {
								src: img.large || img.original,
								alt: `${tree.common_name} (${tree.botanical_name}) specimen ${idx + 1}`,
								className: "h-full w-full object-cover"
							}) }, idx))
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setIsLightboxOpen(true),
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
				}), /* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-6 space-y-8",
					children: [
						/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap items-center gap-2 mb-3",
								children: [
									tree.category && /* @__PURE__ */ jsx("span", {
										className: "nat-eyebrow",
										children: tree.category.name
									}),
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
						/* @__PURE__ */ jsxs("section", {
							"aria-labelledby": "stock-heading",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between mb-3",
								children: [/* @__PURE__ */ jsx("h2", {
									id: "stock-heading",
									className: "font-serif-display text-xl font-semibold text-nat-dark",
									children: "Container sizes & stock"
								}), /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: openQuoteDrawer,
									className: "text-xs font-semibold text-nat-green hover:underline",
									children: "View quote basket"
								})]
							}), tree.stock && tree.stock.length > 0 ? /* @__PURE__ */ jsx("div", {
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
									] }) }), /* @__PURE__ */ jsx("tbody", { children: tree.stock.map((s) => /* @__PURE__ */ jsxs("tr", { children: [
										/* @__PURE__ */ jsx("td", {
											className: "font-semibold text-nat-dark",
											children: s.container_size
										}),
										/* @__PURE__ */ jsx("td", { children: s.quantity.toLocaleString() }),
										/* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(StockStatusBadge, {
											isAvailable: s.is_available,
											quantity: s.quantity
										}) }),
										/* @__PURE__ */ jsx("td", { children: s.price ? `R ${s.price}` : "POA" }),
										/* @__PURE__ */ jsx("td", {
											className: "text-right",
											children: /* @__PURE__ */ jsxs("button", {
												type: "button",
												onClick: () => handleAddToBasket(s.container_size),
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
						}),
						specs.length > 0 && /* @__PURE__ */ jsxs("section", {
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
						}),
						/* @__PURE__ */ jsxs("section", {
							"aria-labelledby": "direct-quote-heading",
							className: "rounded-md border border-nat-line bg-nat-surface p-6",
							children: [/* @__PURE__ */ jsxs("h2", {
								id: "direct-quote-heading",
								className: "font-serif-display text-xl font-semibold text-nat-dark mb-4",
								children: ["Enquire about ", tree.common_name]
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
										children: [/* @__PURE__ */ jsx("span", {
											className: "text-xs text-nat-muted",
											children: "Response within 1 business day · 021 300 5883"
										}), /* @__PURE__ */ jsx("button", {
											type: "submit",
											disabled: isSubmitting,
											className: "nat-btn nat-btn--primary",
											children: isSubmitting ? "Sending..." : "Send enquiry"
										})]
									})
								]
							})]
						})
					]
				})]
			}),
			isLightboxOpen && /* @__PURE__ */ jsxs("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-nat-dark/95 p-4",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Full screen image gallery",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => setIsLightboxOpen(false),
					"aria-label": "Close lightbox",
					className: "absolute top-4 right-4 z-20 flex size-11 items-center justify-center rounded-sm bg-white/10 text-white hover:bg-white/20",
					children: /* @__PURE__ */ jsx(X, { className: "size-6" })
				}), /* @__PURE__ */ jsxs("div", {
					className: "w-full max-w-4xl relative",
					children: [/* @__PURE__ */ jsx(Swiper, {
						initialSlide: activeImageIndex,
						onSwiper: setLightboxSwiper,
						spaceBetween: 20,
						className: "w-full",
						children: images.map((img, idx) => /* @__PURE__ */ jsx(SwiperSlide, { children: /* @__PURE__ */ jsx("img", {
							src: img.original || img.large,
							alt: `${tree.common_name} full view ${idx + 1}`,
							className: "mx-auto max-h-[80vh] w-auto object-contain rounded-sm"
						}) }, idx))
					}), images.length > 1 && /* @__PURE__ */ jsxs("div", {
						className: "mt-4 flex justify-center gap-3",
						children: [/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => lightboxSwiper?.slidePrev(),
							"aria-label": "Previous image",
							className: "flex size-10 items-center justify-center rounded-sm bg-white/10 text-white hover:bg-white/20",
							children: /* @__PURE__ */ jsx(ChevronLeft, { className: "size-5" })
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => lightboxSwiper?.slideNext(),
							"aria-label": "Next image",
							className: "flex size-10 items-center justify-center rounded-sm bg-white/10 text-white hover:bg-white/20",
							children: /* @__PURE__ */ jsx(ChevronRight, { className: "size-5" })
						})]
					})]
				})]
			})
		]
	});
}
export { TreeShowPage as default };
