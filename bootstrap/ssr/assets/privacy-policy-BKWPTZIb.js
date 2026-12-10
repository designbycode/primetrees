import { c as Wrapper, r as useSiteSettings } from "../ssr.js";
import { t as PageHeader } from "./page-header-DfyncVXP.js";
import { t as FixedBotanicalBg } from "./fixed-botanical-bg-CrtAZS6o.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/pages/privacy-policy.tsx
function PrivacyPolicyPage() {
	const settings = useSiteSettings();
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden bg-nat-bg",
		children: [/* @__PURE__ */ jsx(FixedBotanicalBg, { variant: "light" }), /* @__PURE__ */ jsxs(Wrapper, {
			className: "relative z-10 py-10 md:py-14 max-w-4xl",
			children: [/* @__PURE__ */ jsx(PageHeader, {
				badgeText: "Legal & Data Protection",
				title: "Privacy policy",
				description: "How Prime Trees collects, uses, and protects your contact and trade enquiry information."
			}), /* @__PURE__ */ jsxs("div", {
				className: "rounded-md border border-nat-line bg-nat-surface nat-burned-card p-6 sm:p-10 space-y-6 text-sm sm:text-base text-nat-muted leading-relaxed",
				children: [
					/* @__PURE__ */ jsxs("section", {
						className: "space-y-2",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-serif-display text-xl font-semibold text-nat-dark",
							children: "1. Information we collect"
						}), /* @__PURE__ */ jsx("p", { children: "When you submit a quote request, nursery tour booking, or trade enquiry on Prime Trees, we collect only the details needed to respond to your request: your name, company or practice name, role, phone number, email address, delivery area, and requested tree species or quantities." })]
					}),
					/* @__PURE__ */ jsxs("section", {
						className: "space-y-2",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-serif-display text-xl font-semibold text-nat-dark",
							children: "2. How we use your information"
						}), /* @__PURE__ */ jsx("p", { children: "Your details are used solely by the Prime Trees sales and logistics team to prepare wholesale quotations, confirm stock availability, coordinate nursery visits at Mistico Farm, and arrange tree deliveries. We do not sell or rent client contact details to third parties." })]
					}),
					/* @__PURE__ */ jsxs("section", {
						className: "space-y-2",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-serif-display text-xl font-semibold text-nat-dark",
							children: "3. Data storage & POPIA compliance"
						}), /* @__PURE__ */ jsx("p", { children: "Prime Trees handles personal information in accordance with the Protection of Personal Information Act (POPIA) of South Africa. Quote basket items saved in your browser remain locally on your device until you submit an enquiry or clear your basket." })]
					}),
					/* @__PURE__ */ jsxs("section", {
						className: "space-y-2",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-serif-display text-xl font-semibold text-nat-dark",
							children: "4. Contact us"
						}), /* @__PURE__ */ jsxs("p", { children: [
							"To request access to, correction of, or deletion of your contact records, please contact our Paarl office at",
							" ",
							/* @__PURE__ */ jsx("a", {
								href: settings.emailHref,
								className: "font-medium text-nat-green hover:underline",
								children: settings.email
							}),
							" ",
							"or call",
							" ",
							/* @__PURE__ */ jsx("a", {
								href: settings.phoneHref,
								className: "font-medium text-nat-green hover:underline nat-tabular",
								children: settings.phone
							}),
							"."
						] })]
					})
				]
			})]
		})]
	});
}
export { PrivacyPolicyPage as default };
