import { Link } from "@inertiajs/react";
import { Home, Trees } from "lucide-react";
import { a as availabilityList, c as trees, n as Wrapper, o as home } from "../ssr.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/pages/error.tsx
var ERROR_COPY = {
	404: {
		title: "Page not found",
		description: "The page or tree specimen you were looking for could not be found at this address."
	},
	403: {
		title: "Access restricted",
		description: "You do not have permission to view this section of the Prime Trees site."
	},
	500: {
		title: "Something went wrong",
		description: "We encountered an unexpected server issue. Please try again or call our sales desk on 021 300 5883."
	},
	503: {
		title: "Temporarily unavailable",
		description: "The nursery catalogue is undergoing brief maintenance. Please check back shortly."
	}
};
function ErrorPage({ status }) {
	const info = ERROR_COPY[status] || {
		title: "Unexpected error",
		description: "An unexpected error occurred. Return to the homepage or browse our availability list."
	};
	return /* @__PURE__ */ jsx("div", {
		className: "min-h-screen bg-nat-bg text-nat-ink flex items-center",
		children: /* @__PURE__ */ jsxs(Wrapper, {
			className: "py-20 text-center max-w-xl",
			children: [
				/* @__PURE__ */ jsxs("p", {
					className: "nat-eyebrow mb-3 nat-tabular",
					children: ["Error ", status]
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "font-serif-display text-4xl sm:text-5xl font-semibold text-nat-dark",
					children: info.title
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-4 text-base text-nat-muted leading-relaxed",
					children: info.description
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-8 flex flex-wrap justify-center gap-3",
					children: [
						/* @__PURE__ */ jsxs(Link, {
							href: home.url(),
							className: "nat-btn nat-btn--primary",
							children: [/* @__PURE__ */ jsx(Home, {
								className: "size-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "Back to homepage" })]
						}),
						/* @__PURE__ */ jsxs(Link, {
							href: trees.url(),
							className: "nat-btn nat-btn--secondary",
							children: [/* @__PURE__ */ jsx(Trees, {
								className: "size-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "View our trees" })]
						}),
						/* @__PURE__ */ jsx(Link, {
							href: availabilityList.url(),
							className: "nat-btn nat-btn--secondary",
							children: "Availability list"
						})
					]
				})
			]
		})
	});
}
export { ErrorPage as default };
