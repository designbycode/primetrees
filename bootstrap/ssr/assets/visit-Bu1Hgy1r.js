import { jsx, jsxs } from "react/jsx-runtime";
import { Clock, MapPin, Phone } from "lucide-react";
import { t as WatercolorInsetFrame } from "./watercolor-inset-frame-MsCOsZ13.js";
import { c as Wrapper, i as BUYER_ROLES, r as useSiteSettings } from "../ssr.js";
import { t as PageHeader } from "./page-header-DfyncVXP.js";
import { t as FixedBotanicalBg } from "./fixed-botanical-bg-CrtAZS6o.js";
import { useState } from "react";
import { toast } from "sonner";
// resources/js/components/app/delivery-logistics-card.tsx
function DeliveryLogisticsCard() {
	return /* @__PURE__ */ jsxs("section", {
		className: "rounded-md border border-nat-line bg-nat-surface-alt p-6 space-y-4",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-center justify-between gap-4",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-serif-display text-xl font-semibold text-nat-dark",
				children: "Delivery & fleet logistics"
			}), /* @__PURE__ */ jsx("img", {
				src: "/images/nursery/pillar-watercolor-logistics.jpg",
				alt: "Watercolor illustration of a flatbed nursery delivery truck",
				loading: "lazy",
				className: "size-16 shrink-0 object-contain mix-blend-multiply"
			})]
		}), /* @__PURE__ */ jsxs("dl", {
			className: "space-y-3 text-sm",
			children: [
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
					className: "font-semibold text-nat-dark",
					children: "Delivery regions"
				}), /* @__PURE__ */ jsx("dd", {
					className: "text-nat-muted",
					children: "Cape Town metro, Paarl, Stellenbosch, Franschhoek, Winelands, wider Western Cape, and scheduled national bulk freight."
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
					className: "font-semibold text-nat-dark",
					children: "Truck types & offloading"
				}), /* @__PURE__ */ jsx("dd", {
					className: "text-nat-muted",
					children: "Flatbed wholesale trucks for 100L–500L batches and crane-equipped transport for 1000L–2000L mature specimen placement."
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
					className: "font-semibold text-nat-dark",
					children: "Lead times"
				}), /* @__PURE__ */ jsx("dd", {
					className: "text-nat-muted",
					children: "Standard Western Cape orders dispatch within 3–5 business days once stock is tagged and prepared."
				})] })
			]
		})]
	});
}
// resources/js/components/app/nursery-details-card.tsx
function NurseryDetailsCard() {
	const settings = useSiteSettings();
	return /* @__PURE__ */ jsx(WatercolorInsetFrame, {
		as: "section",
		variant: "light",
		sprigSize: "sm",
		innerClassName: "p-6 sm:p-7",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between gap-4",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-serif-display text-2xl font-semibold text-nat-dark",
					children: "Nursery details"
				}), /* @__PURE__ */ jsx("img", {
					src: "/images/nursery/nursery-watercolor-pin.jpg",
					alt: "Watercolor illustration of Mistico Farm nursery signpost",
					loading: "lazy",
					className: "size-16 shrink-0 object-contain mix-blend-multiply"
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "space-y-4 text-sm",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ jsx(MapPin, {
							className: "size-5 text-nat-green shrink-0 mt-0.5",
							strokeWidth: 1.75,
							"aria-hidden": "true"
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
							className: "block text-xs font-semibold uppercase tracking-wider text-nat-muted",
							children: "Farm Address"
						}), /* @__PURE__ */ jsx("span", {
							className: "text-nat-ink font-medium",
							children: settings.fullAddress
						})] })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ jsx(Clock, {
							className: "size-5 text-nat-green shrink-0 mt-0.5",
							strokeWidth: 1.75,
							"aria-hidden": "true"
						}), /* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("span", {
								className: "block text-xs font-semibold uppercase tracking-wider text-nat-muted",
								children: "Opening Hours"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "text-nat-ink font-medium nat-tabular",
								children: settings.weekday_hours
							}),
							/* @__PURE__ */ jsx("span", {
								className: "block text-xs text-nat-muted",
								children: settings.weekend_hours
							})
						] })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ jsx(Phone, {
							className: "size-5 text-nat-green shrink-0 mt-0.5",
							strokeWidth: 1.75,
							"aria-hidden": "true"
						}), /* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("span", {
								className: "block text-xs font-semibold uppercase tracking-wider text-nat-muted",
								children: "Sales Desk"
							}),
							/* @__PURE__ */ jsx("a", {
								href: settings.phoneHref,
								className: "font-semibold text-nat-green hover:underline nat-tabular block",
								children: settings.phone
							}),
							/* @__PURE__ */ jsx("a", {
								href: settings.emailHref,
								className: "text-xs text-nat-muted hover:underline",
								children: settings.email
							})
						] })]
					})
				]
			})]
		})
	});
}
// resources/js/components/app/visit-enquiry-form-card.tsx
var INQUIRY_TYPES = [
	"Schedule Nursery Tour",
	"Wholesale Order & Delivery",
	"Mature Tree (2000L) Public Sale",
	"General Horticultural Inquiry"
];
function VisitEnquiryFormCard() {
	const settings = useSiteSettings();
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [company, setCompany] = useState("");
	const [role, setRole] = useState(BUYER_ROLES[0]);
	const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
	const [message, setMessage] = useState("");
	const [errors, setErrors] = useState({});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const handleSubmit = (e) => {
		e.preventDefault();
		const next = {};
		if (!name.trim()) next.name = "Please enter your name.";
		if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
		if (!phone.trim()) next.phone = "Please enter your phone number.";
		setErrors(next);
		if (Object.keys(next).length > 0) return;
		setIsSubmitting(true);
		setTimeout(() => {
			setIsSubmitting(false);
			toast.success(`${inquiryType} request sent. ${settings.contact_person} and the Prime Trees team will respond within 1 business day.`);
			setName("");
			setEmail("");
			setPhone("");
			setCompany("");
			setMessage("");
			setErrors({});
		}, 700);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "lg:col-span-7 rounded-md border border-nat-line bg-nat-surface p-6 sm:p-8",
		children: [
			/* @__PURE__ */ jsx("h2", {
				className: "font-serif-display text-2xl font-semibold text-nat-dark",
				children: "Book a visit or contact sales"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-1.5 text-sm text-nat-muted",
				children: "Let us know when you would like to visit Mistico Farm or what stock your project requires."
			}),
			/* @__PURE__ */ jsxs("form", {
				onSubmit: handleSubmit,
				noValidate: true,
				className: "mt-6 space-y-4",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsxs("label", {
									htmlFor: "visit-name",
									className: "block text-sm font-medium text-nat-ink mb-1.5",
									children: ["Full Name ", /* @__PURE__ */ jsx("span", {
										className: "text-nat-out",
										children: "*"
									})]
								}),
								/* @__PURE__ */ jsx("input", {
									id: "visit-name",
									type: "text",
									value: name,
									onChange: (e) => setName(e.target.value),
									className: "w-full h-11 rounded-sm border border-nat-line px-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
								}),
								errors.name && /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-nat-out",
									children: errors.name
								})
							] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "visit-company",
								className: "block text-sm font-medium text-nat-ink mb-1.5",
								children: "Company / Practice"
							}), /* @__PURE__ */ jsx("input", {
								id: "visit-company",
								type: "text",
								value: company,
								onChange: (e) => setCompany(e.target.value),
								className: "w-full h-11 rounded-sm border border-nat-line px-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsxs("label", {
									htmlFor: "visit-phone",
									className: "block text-sm font-medium text-nat-ink mb-1.5",
									children: ["Phone ", /* @__PURE__ */ jsx("span", {
										className: "text-nat-out",
										children: "*"
									})]
								}),
								/* @__PURE__ */ jsx("input", {
									id: "visit-phone",
									type: "tel",
									value: phone,
									onChange: (e) => setPhone(e.target.value),
									className: "w-full h-11 rounded-sm border border-nat-line px-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
								}),
								errors.phone && /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-nat-out",
									children: errors.phone
								})
							] }),
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsxs("label", {
									htmlFor: "visit-email",
									className: "block text-sm font-medium text-nat-ink mb-1.5",
									children: ["Email ", /* @__PURE__ */ jsx("span", {
										className: "text-nat-out",
										children: "*"
									})]
								}),
								/* @__PURE__ */ jsx("input", {
									id: "visit-email",
									type: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									className: "w-full h-11 rounded-sm border border-nat-line px-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
								}),
								errors.email && /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-nat-out",
									children: errors.email
								})
							] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "visit-role",
								className: "block text-sm font-medium text-nat-ink mb-1.5",
								children: "I'm a"
							}), /* @__PURE__ */ jsx("select", {
								id: "visit-role",
								value: role,
								onChange: (e) => setRole(e.target.value),
								className: "w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20",
								children: BUYER_ROLES.map((r) => /* @__PURE__ */ jsx("option", {
									value: r,
									children: r
								}, r))
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "visit-type",
								className: "block text-sm font-medium text-nat-ink mb-1.5",
								children: "Enquiry Type"
							}), /* @__PURE__ */ jsx("select", {
								id: "visit-type",
								value: inquiryType,
								onChange: (e) => setInquiryType(e.target.value),
								className: "w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20",
								children: INQUIRY_TYPES.map((t) => /* @__PURE__ */ jsx("option", {
									value: t,
									children: t
								}, t))
							})] })
						]
					}),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						htmlFor: "visit-message",
						className: "block text-sm font-medium text-nat-ink mb-1.5",
						children: "Short Message"
					}), /* @__PURE__ */ jsx("textarea", {
						id: "visit-message",
						rows: 4,
						value: message,
						onChange: (e) => setMessage(e.target.value),
						placeholder: "Preferred visit date/time, or species and delivery address...",
						className: "w-full rounded-sm border border-nat-line p-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
					})] }),
					/* @__PURE__ */ jsxs("div", {
						className: "pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-nat-line",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs text-nat-muted",
							children: "We confirm all nursery visits and wholesale enquiries within 1 business day."
						}), /* @__PURE__ */ jsx("button", {
							type: "submit",
							disabled: isSubmitting,
							className: "nat-btn nat-btn--primary shrink-0",
							children: isSubmitting ? "Sending..." : "Send message"
						})]
					})
				]
			})
		]
	});
}
// resources/js/pages/visit.tsx
function VisitPage() {
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden bg-nat-bg",
		children: [/* @__PURE__ */ jsx(FixedBotanicalBg, { variant: "light" }), /* @__PURE__ */ jsxs(Wrapper, {
			className: "relative z-10 py-10 md:py-14",
			children: [/* @__PURE__ */ jsx(PageHeader, {
				badgeText: "Logistics, Delivery & Nursery Tours",
				title: "Delivery & nursery visits",
				description: "Visitors are welcome at Mistico Farm in Paarl to tour our 20-hectare nursery, inspect uniform batches, or arrange end-to-end flatbed and crane-assisted delivery to your site."
			}), /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-10 items-start",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-5 space-y-6",
					children: [/* @__PURE__ */ jsx(NurseryDetailsCard, {}), /* @__PURE__ */ jsx(DeliveryLogisticsCard, {})]
				}), /* @__PURE__ */ jsx(VisitEnquiryFormCard, {})]
			})]
		})]
	});
}
export { VisitPage as default };
