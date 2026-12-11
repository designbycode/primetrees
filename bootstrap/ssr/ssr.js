import { Head, Link, createInertiaApp, usePage } from "@inertiajs/react";
import createServer from "@inertiajs/react/server";
import { renderToString } from "react-dom/server";
import React, { Suspense, createContext, useCallback, useContext, useEffect, useState } from "react";
import { CircleCheckIcon, Clock, InfoIcon, Loader2Icon, MapPin, Menu, Minus, OctagonXIcon, Phone, Plus, ShoppingBag, Trash2, TriangleAlertIcon, X } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Toaster as Toaster$1, toast } from "sonner";
import { AnimatePresence, motion } from "motion/react";
import { Tooltip } from "radix-ui";
// node_modules/laravel-vite-plugin/inertia-helpers/index.js
async function resolvePageComponent(path, pages) {
	for (const p of Array.isArray(path) ? path : [path]) {
		const page = pages[p];
		if (typeof page === "undefined") continue;
		return typeof page === "function" ? page() : page;
	}
	throw new Error(`Page not found: ${path}`);
}
// resources/js/wayfinder/index.ts
var urlDefaults = () => ({});
var getValue = (value) => {
	if (value === true) return "1";
	if (value === false) return "0";
	return value.toString();
};
var addNestedParams = (obj, prefix, params) => {
	Object.entries(obj).forEach(([subKey, value]) => {
		if (value === void 0) return;
		const paramKey = `${prefix}[${subKey}]`;
		if (Array.isArray(value)) value.forEach((v) => params.append(`${paramKey}[]`, getValue(v)));
		else if (value !== null && typeof value === "object") addNestedParams(value, paramKey, params);
		else if ([
			"string",
			"number",
			"boolean"
		].includes(typeof value)) params.set(paramKey, getValue(value));
	});
};
var clearParamFamily = (params, key) => {
	const toDelete = /* @__PURE__ */ new Set();
	params.forEach((_, paramKey) => {
		if (paramKey === key || paramKey.startsWith(`${key}[`)) toDelete.add(paramKey);
	});
	toDelete.forEach((paramKey) => params.delete(paramKey));
};
var queryParams = (options) => {
	if (!options || !options.query && !options.mergeQuery) return "";
	const query = options.query ?? options.mergeQuery;
	const includeExisting = options.mergeQuery !== void 0;
	const params = new URLSearchParams(includeExisting && typeof window !== "undefined" ? window.location.search : "");
	for (const key in query) {
		const queryValue = query[key];
		if (includeExisting) clearParamFamily(params, key);
		if (queryValue === void 0 || queryValue === null) continue;
		if (Array.isArray(queryValue)) queryValue.forEach((value) => {
			params.append(`${key}[]`, value.toString());
		});
		else if (typeof queryValue === "object") addNestedParams(queryValue, key, params);
		else params.set(key, getValue(queryValue));
	}
	const str = params.toString();
	return str.length > 0 ? `?${str}` : "";
};
var applyUrlDefaults = (existing) => {
	const existingParams = { ...existing ?? {} };
	const defaultParams = urlDefaults();
	for (const key in defaultParams) if (existingParams[key] === void 0 && defaultParams[key] !== void 0) existingParams[key] = defaultParams[key];
	return existingParams;
};
// resources/js/routes/index.ts
/**
* @see \App\Http\Controllers\HomePageIndexController::__invoke
* @see app/Http/Controllers/HomePageIndexController.php:17
* @route '/'
*/
var home = (options) => ({
	url: home.url(options),
	method: "get"
});
home.definition = {
	methods: ["get", "head"],
	url: "/"
};
/**
* @see \App\Http\Controllers\HomePageIndexController::__invoke
* @see app/Http/Controllers/HomePageIndexController.php:17
* @route '/'
*/
home.url = (options) => {
	return home.definition.url + queryParams(options);
};
/**
* @see \App\Http\Controllers\HomePageIndexController::__invoke
* @see app/Http/Controllers/HomePageIndexController.php:17
* @route '/'
*/
home.get = (options) => ({
	url: home.url(options),
	method: "get"
});
/**
* @see \App\Http\Controllers\HomePageIndexController::__invoke
* @see app/Http/Controllers/HomePageIndexController.php:17
* @route '/'
*/
home.head = (options) => ({
	url: home.url(options),
	method: "head"
});
/**
* @see \App\Http\Controllers\AboutPageIndexController::__invoke
* @see app/Http/Controllers/AboutPageIndexController.php:13
* @route '/about'
*/
var about = (options) => ({
	url: about.url(options),
	method: "get"
});
about.definition = {
	methods: ["get", "head"],
	url: "/about"
};
/**
* @see \App\Http\Controllers\AboutPageIndexController::__invoke
* @see app/Http/Controllers/AboutPageIndexController.php:13
* @route '/about'
*/
about.url = (options) => {
	return about.definition.url + queryParams(options);
};
/**
* @see \App\Http\Controllers\AboutPageIndexController::__invoke
* @see app/Http/Controllers/AboutPageIndexController.php:13
* @route '/about'
*/
about.get = (options) => ({
	url: about.url(options),
	method: "get"
});
/**
* @see \App\Http\Controllers\AboutPageIndexController::__invoke
* @see app/Http/Controllers/AboutPageIndexController.php:13
* @route '/about'
*/
about.head = (options) => ({
	url: about.url(options),
	method: "head"
});
/**
* @see \App\Http\Controllers\TreesPageIndexController::__invoke
* @see app/Http/Controllers/TreesPageIndexController.php:13
* @route '/trees'
*/
var trees = (options) => ({
	url: trees.url(options),
	method: "get"
});
trees.definition = {
	methods: ["get", "head"],
	url: "/trees"
};
/**
* @see \App\Http\Controllers\TreesPageIndexController::__invoke
* @see app/Http/Controllers/TreesPageIndexController.php:13
* @route '/trees'
*/
trees.url = (options) => {
	return trees.definition.url + queryParams(options);
};
/**
* @see \App\Http\Controllers\TreesPageIndexController::__invoke
* @see app/Http/Controllers/TreesPageIndexController.php:13
* @route '/trees'
*/
trees.get = (options) => ({
	url: trees.url(options),
	method: "get"
});
/**
* @see \App\Http\Controllers\TreesPageIndexController::__invoke
* @see app/Http/Controllers/TreesPageIndexController.php:13
* @route '/trees'
*/
trees.head = (options) => ({
	url: trees.url(options),
	method: "head"
});
/**
* @see \App\Http\Controllers\AvailabilityIndexController::__invoke
* @see app/Http/Controllers/AvailabilityIndexController.php:14
* @route '/availability-list'
*/
var availabilityList = (options) => ({
	url: availabilityList.url(options),
	method: "get"
});
availabilityList.definition = {
	methods: ["get", "head"],
	url: "/availability-list"
};
/**
* @see \App\Http\Controllers\AvailabilityIndexController::__invoke
* @see app/Http/Controllers/AvailabilityIndexController.php:14
* @route '/availability-list'
*/
availabilityList.url = (options) => {
	return availabilityList.definition.url + queryParams(options);
};
/**
* @see \App\Http\Controllers\AvailabilityIndexController::__invoke
* @see app/Http/Controllers/AvailabilityIndexController.php:14
* @route '/availability-list'
*/
availabilityList.get = (options) => ({
	url: availabilityList.url(options),
	method: "get"
});
/**
* @see \App\Http\Controllers\AvailabilityIndexController::__invoke
* @see app/Http/Controllers/AvailabilityIndexController.php:14
* @route '/availability-list'
*/
availabilityList.head = (options) => ({
	url: availabilityList.url(options),
	method: "head"
});
/**
* @see \App\Http\Controllers\TestimonialsPageIndexController::__invoke
* @see app/Http/Controllers/TestimonialsPageIndexController.php:14
* @route '/testimonials'
*/
var testimonials = (options) => ({
	url: testimonials.url(options),
	method: "get"
});
testimonials.definition = {
	methods: ["get", "head"],
	url: "/testimonials"
};
/**
* @see \App\Http\Controllers\TestimonialsPageIndexController::__invoke
* @see app/Http/Controllers/TestimonialsPageIndexController.php:14
* @route '/testimonials'
*/
testimonials.url = (options) => {
	return testimonials.definition.url + queryParams(options);
};
/**
* @see \App\Http\Controllers\TestimonialsPageIndexController::__invoke
* @see app/Http/Controllers/TestimonialsPageIndexController.php:14
* @route '/testimonials'
*/
testimonials.get = (options) => ({
	url: testimonials.url(options),
	method: "get"
});
/**
* @see \App\Http\Controllers\TestimonialsPageIndexController::__invoke
* @see app/Http/Controllers/TestimonialsPageIndexController.php:14
* @route '/testimonials'
*/
testimonials.head = (options) => ({
	url: testimonials.url(options),
	method: "head"
});
/**
* @see \App\Http\Controllers\VisitPageIndexController::__invoke
* @see app/Http/Controllers/VisitPageIndexController.php:13
* @route '/visit'
*/
var visit = (options) => ({
	url: visit.url(options),
	method: "get"
});
visit.definition = {
	methods: ["get", "head"],
	url: "/visit"
};
/**
* @see \App\Http\Controllers\VisitPageIndexController::__invoke
* @see app/Http/Controllers/VisitPageIndexController.php:13
* @route '/visit'
*/
visit.url = (options) => {
	return visit.definition.url + queryParams(options);
};
/**
* @see \App\Http\Controllers\VisitPageIndexController::__invoke
* @see app/Http/Controllers/VisitPageIndexController.php:13
* @route '/visit'
*/
visit.get = (options) => ({
	url: visit.url(options),
	method: "get"
});
/**
* @see \App\Http\Controllers\VisitPageIndexController::__invoke
* @see app/Http/Controllers/VisitPageIndexController.php:13
* @route '/visit'
*/
visit.head = (options) => ({
	url: visit.url(options),
	method: "head"
});
/**
* @see \App\Http\Controllers\PrivacyPolicyPageIndexController::__invoke
* @see app/Http/Controllers/PrivacyPolicyPageIndexController.php:13
* @route '/privacy-policy'
*/
var privacyPolicy = (options) => ({
	url: privacyPolicy.url(options),
	method: "get"
});
privacyPolicy.definition = {
	methods: ["get", "head"],
	url: "/privacy-policy"
};
/**
* @see \App\Http\Controllers\PrivacyPolicyPageIndexController::__invoke
* @see app/Http/Controllers/PrivacyPolicyPageIndexController.php:13
* @route '/privacy-policy'
*/
privacyPolicy.url = (options) => {
	return privacyPolicy.definition.url + queryParams(options);
};
/**
* @see \App\Http\Controllers\PrivacyPolicyPageIndexController::__invoke
* @see app/Http/Controllers/PrivacyPolicyPageIndexController.php:13
* @route '/privacy-policy'
*/
privacyPolicy.get = (options) => ({
	url: privacyPolicy.url(options),
	method: "get"
});
/**
* @see \App\Http\Controllers\PrivacyPolicyPageIndexController::__invoke
* @see app/Http/Controllers/PrivacyPolicyPageIndexController.php:13
* @route '/privacy-policy'
*/
privacyPolicy.head = (options) => ({
	url: privacyPolicy.url(options),
	method: "head"
});
// resources/js/lib/utils.ts
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function toUrl(href) {
	if (typeof href === "string") return href;
	if (href && typeof href.toString === "function") return href.toString();
	return String(href);
}
// resources/js/components/app/wrapper.tsx
function Wrapper({ as: Component = "div", className, children, ...props }) {
	return /* @__PURE__ */ jsx(Component, {
		className: cn("mx-auto max-w-350 w-full px-4 sm:px-6 lg:px-8", className),
		...props,
		children
	});
}
Wrapper.displayName = "Wrapper";
// resources/js/hooks/use-current-url.ts
function useCurrentUrl() {
	const page = usePage();
	const currentUrlPath = new URL(page.url, typeof window !== "undefined" ? window.location.origin : "http://localhost").pathname;
	const isCurrentUrl = (urlToCheck, currentUrl, startsWith = false) => {
		const urlToCompare = currentUrl ?? currentUrlPath;
		const urlString = toUrl(urlToCheck);
		const comparePath = (path) => startsWith ? urlToCompare.startsWith(path) : path === urlToCompare;
		if (!urlString.startsWith("http")) return comparePath(urlString);
		try {
			return comparePath(new URL(urlString).pathname);
		} catch {
			return false;
		}
	};
	const isCurrentOrParentUrl = (urlToCheck, currentUrl) => {
		return isCurrentUrl(urlToCheck, currentUrl, true);
	};
	const whenCurrentUrl = (urlToCheck, ifTrue, ifFalse = null) => {
		return isCurrentUrl(urlToCheck) ? ifTrue : ifFalse;
	};
	return {
		currentUrl: currentUrlPath,
		isCurrentUrl,
		isCurrentOrParentUrl,
		whenCurrentUrl
	};
}
// resources/js/hooks/use-quote-basket.tsx
var STORAGE_KEY = "primetrees_quote_basket_v1";
var QuoteBasketContext = createContext(null);
function QuoteBasketProvider({ children }) {
	const [items, setItems] = useState([]);
	const [isOpen, setIsOpen] = useState(false);
	useEffect(() => {
		if (typeof window === "undefined") return;
		try {
			const raw = window.localStorage.getItem(STORAGE_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) setItems(parsed);
			}
		} catch {}
	}, []);
	useEffect(() => {
		if (typeof window === "undefined") return;
		try {
			window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
		} catch {}
	}, [items]);
	const openQuoteDrawer = useCallback(() => {
		setIsOpen(true);
	}, []);
	const closeQuoteDrawer = useCallback(() => setIsOpen(false), []);
	const addItem = useCallback((item) => {
		const key = `${item.treeId}-${item.containerSize}`;
		setItems((prev) => {
			if (prev.find((i) => i.key === key)) return prev.map((i) => i.key === key ? {
				...i,
				quantity: i.quantity + item.quantity
			} : i);
			return [...prev, {
				...item,
				key
			}];
		});
		toast.success(`Added ${item.commonName} (${item.containerSize}) to quote basket`, { description: "Click Request a quote in the header to review and send." });
	}, []);
	const removeItem = useCallback((key) => {
		const removed = items.find((i) => i.key === key);
		setItems((prev) => prev.filter((i) => i.key !== key));
		if (removed) toast.info(`Removed ${removed.commonName} (${removed.containerSize}) from quote basket`);
	}, [items]);
	const updateQuantity = useCallback((key, quantity) => {
		if (quantity <= 0) {
			removeItem(key);
			return;
		}
		setItems((prev) => prev.map((i) => i.key === key ? {
			...i,
			quantity
		} : i));
	}, [removeItem]);
	const clearBasket = useCallback(() => {
		setItems([]);
	}, []);
	const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
	return /* @__PURE__ */ jsx(QuoteBasketContext.Provider, {
		value: {
			items,
			totalCount,
			isOpen,
			openQuoteDrawer,
			closeQuoteDrawer,
			addItem,
			updateQuantity,
			removeItem,
			clearBasket
		},
		children
	});
}
function useQuoteBasket() {
	const ctx = useContext(QuoteBasketContext);
	if (!ctx) return {
		items: [],
		totalCount: 0,
		isOpen: false,
		openQuoteDrawer: () => {},
		closeQuoteDrawer: () => {},
		addItem: () => {},
		updateQuantity: () => {},
		removeItem: () => {},
		clearBasket: () => {}
	};
	return ctx;
}
// resources/js/data/nursery-profile.ts
var NURSERY_CONTACT = {
	farmName: "Mistico Equestrian Centre",
	street: "R312, Suid-Agter-Paarl Rd",
	cityPostal: "Paarl, 7630, Western Cape",
	fullAddress: "Mistico Equestrian Centre, R312, Suid-Agter-Paarl Rd, Paarl, 7630",
	phoneDisplay: "021 300 5883",
	phoneHref: "tel:0213005883",
	email: "bruce@primetrees.co.za",
	emailHref: "mailto:bruce@primetrees.co.za",
	weekdayHours: "Monday to Friday: 08:00 – 17:00",
	weekendHours: "Saturday & Sunday: Closed"
};
var BUYER_ROLES = [
	"Landscape Architect",
	"Landscape Contractor",
	"Property Developer",
	"Municipality",
	"School / Institution",
	"General Public (2000L Mature)"
];
var SECTORS_SUPPLIED = [
	"Landscape Architects",
	"Landscape Contractors",
	"Property Developers",
	"Municipalities",
	"Schools & Campuses",
	"Private Estates (2000L Mature)"
];
var NURSERY_STATS = [
	{
		value: "2014",
		label: "Established in Paarl",
		iconSrc: "/images/nursery/stat-watercolor-established.jpg",
		iconAlt: "Watercolor illustration of Paarl Mountain and a mature tree"
	},
	{
		value: "20+ ha",
		label: "Mistico Farm nursery",
		iconSrc: "/images/nursery/stat-watercolor-nursery.jpg",
		iconAlt: "Watercolor illustration of rolling nursery tree rows"
	},
	{
		value: "80,000+",
		label: "Mature trees in stock",
		iconSrc: "/images/nursery/stat-watercolor-stock.jpg",
		iconAlt: "Watercolor illustration of three mature canopy trees"
	},
	{
		value: "100L-2000L",
		label: "Container sizes",
		iconSrc: "/images/nursery/botanical-watercolor-sapling.jpg",
		iconAlt: "Watercolor illustration of a specimen tree in a nursery container"
	},
	{
		value: "25+ yrs",
		label: "Horticultural expertise",
		iconSrc: "/images/nursery/pillar-watercolor-uniformity.jpg",
		iconAlt: "Watercolor illustration of a botanical heritage wreath seal"
	}
];
// resources/js/hooks/use-site-settings.ts
var DEFAULT_SITE_SETTINGS = {
	contact_person: "Bruce Stewart",
	phone: NURSERY_CONTACT.phoneDisplay,
	email: NURSERY_CONTACT.email,
	whatsapp: "",
	farm_name: NURSERY_CONTACT.farmName,
	street_address: NURSERY_CONTACT.street,
	city_postal: NURSERY_CONTACT.cityPostal,
	weekday_hours: NURSERY_CONTACT.weekdayHours,
	weekend_hours: NURSERY_CONTACT.weekendHours,
	map_latitude: "-33.7599571",
	map_longitude: "18.8092257",
	facebook_url: "https://www.facebook.com/primetrees/",
	instagram_url: "https://www.instagram.com/primetrees/",
	youtube_url: "https://www.youtube.com/channel/UC7mM3h6d8v6W2k9M3h6d8v6",
	linkedin_url: "",
	show_notification_bar: true,
	notification_bar_text: "",
	backup_notification_email: NURSERY_CONTACT.email
};
function toPhoneHref(phone) {
	const cleaned = phone.replace(/[^\d+]/g, "");
	return cleaned ? `tel:${cleaned}` : NURSERY_CONTACT.phoneHref;
}
function parseCoordinate(value, fallback) {
	const parsed = Number.parseFloat(value);
	return Number.isFinite(parsed) ? parsed : fallback;
}
function resolveSiteSettings(raw) {
	const merged = {
		...DEFAULT_SITE_SETTINGS,
		...raw ?? {},
		contact_person: raw?.contact_person?.trim() || DEFAULT_SITE_SETTINGS.contact_person,
		phone: raw?.phone?.trim() || DEFAULT_SITE_SETTINGS.phone,
		email: raw?.email?.trim() || DEFAULT_SITE_SETTINGS.email,
		whatsapp: raw?.whatsapp?.trim() ?? DEFAULT_SITE_SETTINGS.whatsapp,
		farm_name: raw?.farm_name?.trim() || DEFAULT_SITE_SETTINGS.farm_name,
		street_address: raw?.street_address?.trim() || DEFAULT_SITE_SETTINGS.street_address,
		city_postal: raw?.city_postal?.trim() || DEFAULT_SITE_SETTINGS.city_postal,
		weekday_hours: raw?.weekday_hours?.trim() || DEFAULT_SITE_SETTINGS.weekday_hours,
		weekend_hours: raw?.weekend_hours?.trim() || DEFAULT_SITE_SETTINGS.weekend_hours,
		map_latitude: raw?.map_latitude?.trim() || DEFAULT_SITE_SETTINGS.map_latitude,
		map_longitude: raw?.map_longitude?.trim() || DEFAULT_SITE_SETTINGS.map_longitude,
		facebook_url: raw?.facebook_url !== void 0 ? raw.facebook_url.trim() : DEFAULT_SITE_SETTINGS.facebook_url,
		instagram_url: raw?.instagram_url !== void 0 ? raw.instagram_url.trim() : DEFAULT_SITE_SETTINGS.instagram_url,
		youtube_url: raw?.youtube_url !== void 0 ? raw.youtube_url.trim() : DEFAULT_SITE_SETTINGS.youtube_url,
		linkedin_url: raw?.linkedin_url !== void 0 ? raw.linkedin_url.trim() : DEFAULT_SITE_SETTINGS.linkedin_url,
		show_notification_bar: raw?.show_notification_bar ?? DEFAULT_SITE_SETTINGS.show_notification_bar,
		notification_bar_text: raw?.notification_bar_text?.trim() ?? DEFAULT_SITE_SETTINGS.notification_bar_text,
		backup_notification_email: raw?.backup_notification_email?.trim() || DEFAULT_SITE_SETTINGS.backup_notification_email
	};
	const addressParts = [
		merged.farm_name,
		merged.street_address,
		merged.city_postal
	].filter(Boolean);
	const socialLinks = [
		{
			label: "Facebook",
			href: merged.facebook_url
		},
		{
			label: "Instagram",
			href: merged.instagram_url
		},
		{
			label: "YouTube",
			href: merged.youtube_url
		},
		{
			label: "LinkedIn",
			href: merged.linkedin_url
		}
	].filter((item) => item.href.length > 0);
	return {
		...merged,
		phoneHref: toPhoneHref(merged.phone),
		emailHref: `mailto:${merged.email}`,
		fullAddress: addressParts.join(", "),
		mapPosition: [parseCoordinate(merged.map_latitude, -33.7599571), parseCoordinate(merged.map_longitude, 18.8092257)],
		socialLinks
	};
}
function useSiteSettings() {
	return resolveSiteSettings(usePage().props.siteSettings);
}
// resources/images/main-logo.png
var main_logo_default = "/build/assets/main-logo-DiM7_PML.png";
// resources/js/layouts/app/app-navigation.tsx
var navLinks = [
	{
		id: "home",
		label: "Home",
		href: home.url()
	},
	{
		id: "about",
		label: "About",
		href: about.url()
	},
	{
		id: "trees",
		label: "Trees",
		href: trees.url()
	},
	{
		id: "availability",
		label: "Availability",
		href: availabilityList.url()
	},
	{
		id: "testimonials",
		label: "Testimonials",
		href: testimonials.url()
	},
	{
		id: "delivery",
		label: "Delivery & Visit",
		href: visit.url()
	}
];
function AppNavigation() {
	const { isCurrentUrl, isCurrentOrParentUrl } = useCurrentUrl();
	const { items, openQuoteDrawer } = useQuoteBasket();
	const settings = useSiteSettings();
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	return /* @__PURE__ */ jsxs("header", {
		className: "sticky top-3 z-40 border border-nat-accent/25 bg-linear-to-b from-nat-surface/95 via-nat-bg/95 to-nat-surface-alt/95 backdrop-blur-md shadow-[inset_0_0_20px_rgba(140,88,42,0.16),inset_0_-2px_6px_rgba(20,37,28,0.08),0_6px_20px_rgba(20,37,28,0.06)] print:hidden",
		children: [/* @__PURE__ */ jsxs(Wrapper, {
			className: "py-3.5 pl-65! relative flex items-center justify-between gap-4",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "absolute -left-6",
					children: [/* @__PURE__ */ jsx("div", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute inset-0 -translate-x-1 translate-y-1 rounded-xl -skew-x-18 bg-linear-to-br from-nat-green via-nat-in-stock to-nat-green-deep shadow-[0_0_24px_rgba(31,77,54,0.45)]"
					}), /* @__PURE__ */ jsx(Link, {
						prefetch: true,
						href: home.url(),
						className: "relative z-10 flex items-center gap-3 group px-12 rounded-xl -skew-x-18 border border-nat-green/25 bg-linear-to-b from-nat-surface/95 via-nat-bg/95 to-nat-surface-alt/95 backdrop-blur-md shadow-[inset_0_0_20px_rgba(140,88,42,0.16),inset_0_-2px_6px_rgba(20,37,28,0.08),0_6px_20px_rgba(20,37,28,0.06)]",
						children: /* @__PURE__ */ jsx("img", {
							src: main_logo_default,
							alt: "Prime Trees",
							className: "h-24 skew-x-18"
						})
					})]
				}),
				/* @__PURE__ */ jsx("nav", {
					"aria-label": "Primary",
					className: "hidden lg:flex items-center gap-7",
					children: navLinks.map((link) => {
						const isActive = link.href === home.url() ? isCurrentUrl(link.href) : isCurrentOrParentUrl(link.href);
						return /* @__PURE__ */ jsx(Link, {
							prefetch: true,
							href: link.href,
							"aria-current": isActive ? "page" : void 0,
							className: `text-sm font-medium transition-colors py-1 border-b-2 ${isActive ? "border-nat-green text-nat-dark" : "border-transparent text-nat-muted hover:text-nat-dark"}`,
							children: link.label
						}, link.id);
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "hidden md:flex ml-auto lg:ml-0 items-center gap-3",
					children: [/* @__PURE__ */ jsxs("a", {
						href: settings.phoneHref,
						className: "hidden xl:inline-flex items-center gap-2.5 min-h-11 px-2 py-1 rounded-xl transition-colors hover:bg-nat-green-soft/50 focus-visible:outline-3 focus-visible:outline-nat-accent focus-visible:outline-offset-3",
						children: [/* @__PURE__ */ jsx("span", {
							className: "inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-nat-green-soft text-nat-green",
							children: /* @__PURE__ */ jsx(Phone, {
								className: "size-4",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ jsxs("span", {
							className: "flex flex-col leading-[1.15]",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-[10px] font-semibold tracking-[0.08em] uppercase text-nat-muted",
								children: "Sales Desk"
							}), /* @__PURE__ */ jsx("span", {
								className: "text-sm font-semibold text-nat-dark nat-tabular",
								children: settings.phone
							})]
						})]
					}), /* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: openQuoteDrawer,
						className: "inline-flex items-center gap-2.5 min-h-[44px] px-5 rounded-sm bg-nat-accent text-white text-[15px] font-semibold leading-none cursor-pointer transition-colors hover:bg-[#9e5225] focus-visible:outline-3 focus-visible:outline-nat-accent focus-visible:outline-offset-3",
						children: [
							/* @__PURE__ */ jsx(ShoppingBag, {
								className: "size-4",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ jsx("span", { children: "Request a quote" }),
							items.length > 0 && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
								className: "w-px h-4 bg-white/30",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", {
								className: "text-[13px] text-white/90 nat-tabular",
								children: items.length
							})] })
						]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex lg:hidden ml-auto md:ml-0 items-center gap-2",
					children: [/* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: openQuoteDrawer,
						className: "md:hidden inline-flex items-center gap-1.5 rounded-sm bg-nat-accent px-3 py-2.5 text-xs font-semibold text-white min-h-[44px] cursor-pointer hover:bg-[#9e5225]",
						children: [
							/* @__PURE__ */ jsx(ShoppingBag, {
								className: "size-3.5",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ jsx("span", { children: "Quote" }),
							items.length > 0 && /* @__PURE__ */ jsx("span", {
								className: "rounded-sm bg-white/20 px-1.5 py-0.5 text-[11px] text-white nat-tabular",
								children: items.length
							})
						]
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setIsMobileMenuOpen(!isMobileMenuOpen),
						className: "flex size-11 items-center justify-center rounded-sm border border-nat-line bg-nat-surface text-nat-ink hover:bg-nat-surface-alt",
						"aria-label": isMobileMenuOpen ? "Close menu" : "Open menu",
						"aria-expanded": isMobileMenuOpen,
						children: isMobileMenuOpen ? /* @__PURE__ */ jsx(X, { className: "size-5" }) : /* @__PURE__ */ jsx(Menu, { className: "size-5" })
					})]
				})
			]
		}), isMobileMenuOpen && /* @__PURE__ */ jsx("div", {
			className: "lg:hidden border-t border-nat-line bg-nat-bg",
			children: /* @__PURE__ */ jsxs(Wrapper, {
				className: "py-4 flex flex-col gap-1",
				children: [
					navLinks.map((link) => {
						const isActive = link.href === home.url() ? isCurrentUrl(link.href) : isCurrentOrParentUrl(link.href);
						return /* @__PURE__ */ jsx(Link, {
							href: link.href,
							onClick: () => setIsMobileMenuOpen(false),
							className: `px-3 py-3 rounded-sm text-base font-medium min-h-[44px] flex items-center ${isActive ? "bg-nat-green-soft text-nat-green-deep" : "text-nat-ink hover:bg-nat-surface-alt"}`,
							children: link.label
						}, link.id);
					}),
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => {
							setIsMobileMenuOpen(false);
							openQuoteDrawer();
						},
						className: "mt-2 md:hidden inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-sm bg-nat-accent text-white text-sm font-semibold hover:bg-[#9e5225] transition-colors",
						children: [
							/* @__PURE__ */ jsx(ShoppingBag, {
								className: "size-4",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ jsx("span", { children: "Request a quote" }),
							items.length > 0 && /* @__PURE__ */ jsx("span", {
								className: "rounded-sm bg-white/20 px-1.5 py-0.5 text-xs text-white nat-tabular",
								children: items.length
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-3 pt-3 border-t border-nat-line flex items-center justify-between px-3",
						children: [/* @__PURE__ */ jsxs("a", {
							href: settings.phoneHref,
							className: "inline-flex items-center gap-2 text-sm font-semibold text-nat-green nat-tabular",
							children: [/* @__PURE__ */ jsx(Phone, { className: "size-4" }), settings.phone]
						}), /* @__PURE__ */ jsx("span", {
							className: "text-xs text-nat-muted",
							children: settings.weekday_hours
						})]
					})
				]
			})
		})]
	});
}
// resources/js/layouts/app/app-footer.tsx
function AppFooter() {
	const { openQuoteDrawer } = useQuoteBasket();
	const settings = useSiteSettings();
	return /* @__PURE__ */ jsx("footer", {
		className: "bg-nat-dark text-nat-on-dark border-t border-white/10 mt-auto w-full print:hidden",
		children: /* @__PURE__ */ jsxs(Wrapper, {
			className: "py-14 md:py-16",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "md:col-span-4 space-y-4",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("span", {
									className: "font-serif-display text-2xl font-semibold text-nat-on-dark",
									children: "Prime Trees"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "font-serif-display italic text-sm text-nat-on-dark-muted mt-1",
									children: "Grown in the Winelands · 100L – 2000L"
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mt-2.5 h-0.5 w-12 bg-nat-accent",
									"aria-hidden": "true"
								})
							] }),
							/* @__PURE__ */ jsx("p", {
								className: "text-sm text-nat-on-dark/80 leading-relaxed max-w-sm",
								children: "Producing and supplying uniform shade, ornamental, indigenous, and exotic trees from 100L to 2000L for landscape architects, contractors, developers, municipalities, and the public."
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "pt-2 flex items-center gap-4",
								children: [/* @__PURE__ */ jsx("img", {
									src: "/images/nursery/sali-badge.png",
									alt: "SALI Member",
									className: "h-10 w-auto opacity-90 brightness-110",
									loading: "lazy"
								}), /* @__PURE__ */ jsx("span", {
									className: "text-xs text-nat-on-dark/75",
									children: "Member of the South African Landscaping Institute"
								})]
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "md:col-span-3 space-y-3 text-sm",
						children: [
							/* @__PURE__ */ jsx("h3", {
								className: "text-xs font-semibold uppercase tracking-[0.12em] text-nat-on-dark-muted",
								children: "Nursery & Hours"
							}),
							/* @__PURE__ */ jsxs("address", {
								className: "not-italic text-nat-on-dark/85 leading-relaxed",
								children: [
									settings.farm_name,
									/* @__PURE__ */ jsx("br", {}),
									settings.street_address,
									/* @__PURE__ */ jsx("br", {}),
									settings.city_postal
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "space-y-1 text-nat-on-dark/85 nat-tabular",
								children: [
									/* @__PURE__ */ jsxs("p", { children: ["Contact: ", settings.contact_person] }),
									/* @__PURE__ */ jsxs("p", { children: [
										"Phone:",
										" ",
										/* @__PURE__ */ jsx("a", {
											href: settings.phoneHref,
											className: "font-semibold text-nat-on-dark hover:underline",
											children: settings.phone
										})
									] }),
									/* @__PURE__ */ jsxs("p", { children: [
										"Email:",
										" ",
										/* @__PURE__ */ jsx("a", {
											href: settings.emailHref,
											className: "hover:underline",
											children: settings.email
										})
									] })
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "pt-1 text-xs text-nat-on-dark/75 space-y-0.5 nat-tabular",
								children: [/* @__PURE__ */ jsx("p", { children: settings.weekday_hours }), /* @__PURE__ */ jsx("p", { children: settings.weekend_hours })]
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "md:col-span-2 space-y-3 text-sm",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "text-xs font-semibold uppercase tracking-[0.12em] text-nat-on-dark-muted",
							children: "Pages"
						}), /* @__PURE__ */ jsxs("ul", {
							className: "space-y-2 text-nat-on-dark/85",
							children: [
								/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
									href: home.url(),
									className: "hover:text-white transition-colors",
									children: "Home"
								}) }),
								/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
									href: about.url(),
									className: "hover:text-white transition-colors",
									children: "About Prime Trees"
								}) }),
								/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
									href: trees.url(),
									className: "hover:text-white transition-colors",
									children: "View Our Trees"
								}) }),
								/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
									href: availabilityList.url(),
									className: "hover:text-white transition-colors",
									children: "Availability List"
								}) }),
								/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
									href: testimonials.url(),
									className: "hover:text-white transition-colors",
									children: "Testimonials"
								}) }),
								/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
									href: visit.url(),
									className: "hover:text-white transition-colors",
									children: "Delivery & Visits"
								}) })
							]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "md:col-span-3 space-y-3",
						children: [
							/* @__PURE__ */ jsx("h3", {
								className: "text-xs font-semibold uppercase tracking-[0.12em] text-nat-on-dark-muted",
								children: "Delivery Regions"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-sm text-nat-on-dark/80 leading-relaxed",
								children: "Dedicated flatbed and crane-offload delivery across Cape Town, Paarl, Stellenbosch, the Western Cape, and bulk national projects."
							}),
							/* @__PURE__ */ jsx("div", {
								className: "pt-2",
								children: /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: openQuoteDrawer,
									className: "nat-btn nat-btn--on-dark w-full sm:w-auto",
									children: "Request a trade quote"
								})
							})
						]
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "pt-6 flex flex-col gap-4 text-xs text-nat-on-dark/75",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col sm:flex-row items-center justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center gap-x-4 gap-y-1",
						children: [/* @__PURE__ */ jsxs("span", { children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" Prime Trees. All Rights Reserved."
						] }), /* @__PURE__ */ jsx(Link, {
							href: privacyPolicy.url(),
							className: "hover:text-nat-on-dark underline-offset-4 hover:underline",
							children: "Privacy Policy"
						})]
					}), /* @__PURE__ */ jsx("div", {
						className: "flex items-center gap-6",
						children: settings.socialLinks.map((social) => /* @__PURE__ */ jsx("a", {
							href: social.href,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "hover:text-nat-on-dark transition-colors",
							children: social.label
						}, social.label))
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "pt-3.5 border-t border-white/10 text-nat-on-dark/70",
					children: [
						"Designed and developed by",
						" ",
						/* @__PURE__ */ jsx("a", {
							href: "https://designbycode.co.za",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "font-medium text-nat-on-dark/90 hover:underline underline-offset-4",
							children: "designbycode"
						})
					]
				})]
			})]
		})
	});
}
// resources/js/layouts/app/app-notification-bar.tsx
var FIXED_SA_HOLIDAYS = /* @__PURE__ */ new Set([
	"01-01",
	"03-21",
	"04-27",
	"05-01",
	"06-16",
	"08-09",
	"09-24",
	"12-16",
	"12-25",
	"12-26"
]);
function checkNurseryOpen() {
	try {
		const now = /* @__PURE__ */ new Date();
		const parts = new Intl.DateTimeFormat("en-ZA", {
			timeZone: "Africa/Johannesburg",
			weekday: "short",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
			hour12: false
		}).formatToParts(now);
		const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
		const weekday = map.weekday;
		const monthDay = `${map.month}-${map.day}`;
		const hour = parseInt(map.hour, 10);
		if (weekday === "Sat" || weekday === "Sun") return false;
		if (FIXED_SA_HOLIDAYS.has(monthDay)) return false;
		return hour >= 8 && hour < 17;
	} catch {
		return false;
	}
}
function AppNotificationBar() {
	const [isOpenNow, setIsOpenNow] = useState(null);
	const settings = useSiteSettings();
	useEffect(() => {
		setIsOpenNow(checkNurseryOpen());
		const timer = window.setInterval(() => {
			setIsOpenNow(checkNurseryOpen());
		}, 6e4);
		return () => window.clearInterval(timer);
	}, []);
	if (!settings.show_notification_bar) return null;
	return /* @__PURE__ */ jsx("div", {
		className: "bg-nat-dark text-nat-on-dark text-xs border-b mb-3 border-white/10 print:hidden",
		children: /* @__PURE__ */ jsxs(Wrapper, {
			className: "py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-1.5 text-nat-on-dark/85",
				children: [/* @__PURE__ */ jsx(MapPin, {
					className: "size-3.5 text-nat-on-dark-muted shrink-0",
					"aria-hidden": "true"
				}), /* @__PURE__ */ jsx("span", { children: settings.notification_bar_text || settings.fullAddress })]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-nat-on-dark/90",
				children: [/* @__PURE__ */ jsxs("span", {
					className: "inline-flex items-center gap-1.5 nat-tabular",
					children: [/* @__PURE__ */ jsx(Clock, {
						className: "size-3.5 text-nat-on-dark-muted shrink-0",
						"aria-hidden": "true"
					}), /* @__PURE__ */ jsxs("span", { children: [settings.weekday_hours, " (Closed on public holidays)"] })]
				}), isOpenNow !== null && /* @__PURE__ */ jsxs("span", {
					className: `inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 text-[11px] font-semibold ${isOpenNow ? "bg-nat-in-stock/30 text-nat-in-stock-soft border border-nat-on-dark-muted/30" : "bg-white/10 text-nat-on-dark/80 border border-white/15"}`,
					children: [/* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						className: `size-1.5 rounded-full ${isOpenNow ? "bg-nat-in-stock-dot" : "bg-nat-on-dark/50"}`
					}), /* @__PURE__ */ jsx("span", { children: isOpenNow ? "Open now" : "Closed now" })]
				})]
			})]
		})
	});
}
// resources/js/components/app/quote-drawer.tsx
function QuoteDrawer() {
	const settings = useSiteSettings();
	const { items, isOpen, closeQuoteDrawer, updateQuantity, removeItem, clearBasket } = useQuoteBasket();
	const [name, setName] = useState("");
	const [company, setCompany] = useState("");
	const [role, setRole] = useState(BUYER_ROLES[0]);
	const [deliveryArea, setDeliveryArea] = useState("");
	const [timeline, setTimeline] = useState("");
	const [phone, setPhone] = useState("");
	const [email, setEmail] = useState("");
	const [notes, setNotes] = useState("");
	const [errors, setErrors] = useState({});
	const [isSubmitting, setIsSubmitting] = useState(false);
	useEffect(() => {
		if (!isOpen) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") closeQuoteDrawer();
		};
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKeyDown);
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [isOpen, closeQuoteDrawer]);
	const validate = () => {
		const next = {};
		if (!name.trim()) next.name = "Please enter your full name.";
		if (!phone.trim()) next.phone = "Please enter a contact phone number.";
		if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
		if (items.length === 0 && !notes.trim()) next.notes = "Add trees to your quote basket or specify the species and quantities you require.";
		setErrors(next);
		return Object.keys(next).length === 0;
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!validate()) return;
		setIsSubmitting(true);
		setTimeout(() => {
			setIsSubmitting(false);
			toast.success(`Trade quote request received. ${settings.contact_person} and our Paarl sales team will respond within 1 business day.`);
			clearBasket();
			setName("");
			setCompany("");
			setDeliveryArea("");
			setTimeline("");
			setPhone("");
			setEmail("");
			setNotes("");
			setErrors({});
			closeQuoteDrawer();
		}, 700);
	};
	return /* @__PURE__ */ jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsx(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: {
			duration: .25,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		className: "fixed inset-0 z-50 flex justify-end bg-nat-dark/60 backdrop-blur-[2px]",
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "quote-drawer-title",
		onClick: closeQuoteDrawer,
		children: /* @__PURE__ */ jsxs(motion.div, {
			initial: { x: "100%" },
			animate: { x: 0 },
			exit: { x: "100%" },
			transition: {
				type: "spring",
				stiffness: 340,
				damping: 24,
				mass: .9
			},
			className: "relative flex h-full w-full max-w-xl flex-col bg-nat-bg text-nat-ink shadow-2xl border-l border-nat-line",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-start justify-between border-b border-nat-line bg-nat-surface px-6 py-5",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
					className: "nat-eyebrow",
					children: "Wholesale Trade Desk"
				}), /* @__PURE__ */ jsx("h2", {
					id: "quote-drawer-title",
					className: "mt-1 font-serif-display text-2xl font-semibold tracking-tight text-nat-dark",
					children: "Request a trade quote"
				})] }), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: closeQuoteDrawer,
					className: "flex size-11 items-center justify-center rounded-sm border border-nat-line text-nat-ink hover:bg-nat-surface-alt focus-visible:outline-3 focus-visible:outline-nat-accent",
					"aria-label": "Close quote drawer",
					children: /* @__PURE__ */ jsx(X, { className: "size-5" })
				})]
			}), /* @__PURE__ */ jsxs("form", {
				onSubmit: handleSubmit,
				noValidate: true,
				className: "flex-1 overflow-y-auto px-6 py-6 space-y-6",
				children: [
					/* @__PURE__ */ jsxs("section", {
						"aria-label": "Selected trees in quote basket",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between mb-3",
							children: [/* @__PURE__ */ jsxs("h3", {
								className: "text-sm font-semibold uppercase tracking-wider text-nat-muted",
								children: [
									"Quote Basket (",
									items.length,
									" ",
									items.length === 1 ? "line" : "lines",
									")"
								]
							}), items.length > 0 && /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: clearBasket,
								className: "text-xs font-medium text-nat-out hover:underline",
								children: "Clear all"
							})]
						}), items.length === 0 ? /* @__PURE__ */ jsxs("div", {
							className: "rounded-md border border-dashed border-nat-line bg-nat-surface p-4 text-sm text-nat-muted",
							children: [
								"No trees added yet. You can add specific species and container sizes from the",
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "font-medium text-nat-green",
									children: "Availability List"
								}),
								" ",
								"or",
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "font-medium text-nat-green",
									children: "Trees Directory"
								}),
								", or describe your requirements below."
							]
						}) : /* @__PURE__ */ jsx("ul", {
							className: "divide-y divide-nat-line rounded-md border border-nat-line bg-nat-surface",
							children: items.map((item) => /* @__PURE__ */ jsxs("li", {
								className: "flex items-center justify-between gap-3 p-3.5",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ jsx("p", {
										className: "font-serif-display text-base font-medium text-nat-dark truncate",
										children: item.commonName
									}), /* @__PURE__ */ jsxs("p", {
										className: "text-xs italic text-nat-muted truncate",
										children: [
											item.botanicalName,
											" ·",
											" ",
											/* @__PURE__ */ jsx("span", {
												className: "not-italic font-semibold text-nat-green",
												children: item.containerSize
											})
										]
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => updateQuantity(item.key, item.quantity - 1),
											className: "flex size-8 items-center justify-center rounded-sm border border-nat-line hover:bg-nat-surface-alt",
											"aria-label": `Decrease quantity for ${item.commonName}`,
											children: /* @__PURE__ */ jsx(Minus, { className: "size-3.5" })
										}),
										/* @__PURE__ */ jsx("input", {
											type: "number",
											min: 1,
											value: item.quantity,
											onChange: (e) => updateQuantity(item.key, Math.max(1, parseInt(e.target.value, 10) || 1)),
											className: "w-14 h-8 rounded-sm border border-nat-line text-center text-sm font-medium nat-tabular",
											"aria-label": `Quantity for ${item.commonName}`
										}),
										/* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => updateQuantity(item.key, item.quantity + 1),
											className: "flex size-8 items-center justify-center rounded-sm border border-nat-line hover:bg-nat-surface-alt",
											"aria-label": `Increase quantity for ${item.commonName}`,
											children: /* @__PURE__ */ jsx(Plus, { className: "size-3.5" })
										}),
										/* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => removeItem(item.key),
											className: "ml-1 flex size-8 items-center justify-center rounded-sm text-nat-muted hover:text-nat-out",
											"aria-label": `Remove ${item.commonName}`,
											children: /* @__PURE__ */ jsx(Trash2, { className: "size-4" })
										})
									]
								})]
							}, item.key))
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsxs("label", {
									htmlFor: "quote-name",
									className: "block text-sm font-medium text-nat-ink mb-1.5",
									children: ["Full Name ", /* @__PURE__ */ jsx("span", {
										className: "text-nat-out",
										children: "*"
									})]
								}),
								/* @__PURE__ */ jsx("input", {
									id: "quote-name",
									type: "text",
									value: name,
									onChange: (e) => setName(e.target.value),
									className: "w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
								}),
								errors.name && /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-nat-out",
									children: errors.name
								})
							] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "quote-company",
								className: "block text-sm font-medium text-nat-ink mb-1.5",
								children: "Company / Practice"
							}), /* @__PURE__ */ jsx("input", {
								id: "quote-company",
								type: "text",
								value: company,
								onChange: (e) => setCompany(e.target.value),
								className: "w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "quote-role",
								className: "block text-sm font-medium text-nat-ink mb-1.5",
								children: "I'm a"
							}), /* @__PURE__ */ jsx("select", {
								id: "quote-role",
								value: role,
								onChange: (e) => setRole(e.target.value),
								className: "w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20",
								children: BUYER_ROLES.map((r) => /* @__PURE__ */ jsx("option", {
									value: r,
									children: r
								}, r))
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsxs("label", {
									htmlFor: "quote-phone",
									className: "block text-sm font-medium text-nat-ink mb-1.5",
									children: ["Phone ", /* @__PURE__ */ jsx("span", {
										className: "text-nat-out",
										children: "*"
									})]
								}),
								/* @__PURE__ */ jsx("input", {
									id: "quote-phone",
									type: "tel",
									value: phone,
									onChange: (e) => setPhone(e.target.value),
									className: "w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
								}),
								errors.phone && /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-nat-out",
									children: errors.phone
								})
							] }),
							/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsxs("label", {
									htmlFor: "quote-email",
									className: "block text-sm font-medium text-nat-ink mb-1.5",
									children: ["Email ", /* @__PURE__ */ jsx("span", {
										className: "text-nat-out",
										children: "*"
									})]
								}),
								/* @__PURE__ */ jsx("input", {
									id: "quote-email",
									type: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									className: "w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
								}),
								errors.email && /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-nat-out",
									children: errors.email
								})
							] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "quote-delivery",
								className: "block text-sm font-medium text-nat-ink mb-1.5",
								children: "Delivery Area"
							}), /* @__PURE__ */ jsx("input", {
								id: "quote-delivery",
								type: "text",
								value: deliveryArea,
								onChange: (e) => setDeliveryArea(e.target.value),
								placeholder: "e.g. Cape Town, Paarl, Winelands",
								className: "w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
							})] })
						]
					}),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						htmlFor: "quote-timeline",
						className: "block text-sm font-medium text-nat-ink mb-1.5",
						children: "Project Timeline / Required Delivery Window"
					}), /* @__PURE__ */ jsx("input", {
						id: "quote-timeline",
						type: "text",
						value: timeline,
						onChange: (e) => setTimeline(e.target.value),
						placeholder: "e.g. Within 2 weeks, or Q3 planting phase",
						className: "w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("label", {
							htmlFor: "quote-notes",
							className: "block text-sm font-medium text-nat-ink mb-1.5",
							children: "Species, Quantities & Site Access Notes"
						}),
						/* @__PURE__ */ jsx("textarea", {
							id: "quote-notes",
							rows: 3,
							value: notes,
							onChange: (e) => setNotes(e.target.value),
							placeholder: "Specify additional species, stem girth requirements, or crane offload access...",
							className: "w-full rounded-sm border border-nat-line bg-nat-surface p-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
						}),
						errors.notes && /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-xs text-nat-out",
							children: errors.notes
						})
					] }),
					/* @__PURE__ */ jsxs("div", {
						className: "border-t border-nat-line pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
						children: [/* @__PURE__ */ jsxs("p", {
							className: "text-xs text-nat-muted leading-relaxed",
							children: [
								"Wholesale responses within",
								" ",
								/* @__PURE__ */ jsx("strong", {
									className: "text-nat-dark",
									children: "1 business day"
								}),
								".",
								/* @__PURE__ */ jsx("br", {}),
								"Direct line:",
								" ",
								/* @__PURE__ */ jsx("a", {
									href: settings.phoneHref,
									className: "font-semibold text-nat-green hover:underline",
									children: settings.phone
								})
							]
						}), /* @__PURE__ */ jsx("button", {
							type: "submit",
							disabled: isSubmitting,
							className: "nat-btn nat-btn--primary shrink-0 disabled:opacity-60",
							children: isSubmitting ? "Sending..." : "Submit Quote Request"
						})]
					})
				]
			})]
		})
	}) });
}
// resources/js/components/ui/sonner.tsx
var Toaster = ({ ...props }) => {
	return /* @__PURE__ */ jsx(Toaster$1, {
		position: "bottom-right",
		theme: "light",
		className: "toaster group z-[100]",
		icons: {
			success: /* @__PURE__ */ jsx(CircleCheckIcon, { className: "size-4 text-nat-in-stock" }),
			info: /* @__PURE__ */ jsx(InfoIcon, { className: "size-4 text-nat-green" }),
			warning: /* @__PURE__ */ jsx(TriangleAlertIcon, { className: "size-4 text-nat-low" }),
			error: /* @__PURE__ */ jsx(OctagonXIcon, { className: "size-4 text-nat-out" }),
			loading: /* @__PURE__ */ jsx(Loader2Icon, { className: "size-4 animate-spin text-nat-green" })
		},
		style: {
			"--normal-bg": "var(--nat-surface)",
			"--normal-text": "var(--nat-ink)",
			"--normal-border": "var(--nat-line)",
			"--border-radius": "6px"
		},
		toastOptions: { classNames: { toast: "cn-toast shadow-lg border border-nat-line" } },
		...props
	});
};
// resources/js/layouts/app-layout.tsx
var MapSection = React.lazy(() => import("./assets/map-section-CMIqalrF.js"));
function AppLayout({ children, title }) {
	const [isMounted, setIsMounted] = useState(false);
	const { component } = usePage();
	useEffect(() => {
		setIsMounted(true);
	}, []);
	const isErrorPage = component === "error";
	return /* @__PURE__ */ jsxs(QuoteBasketProvider, { children: [
		/* @__PURE__ */ jsx(Head, { title: title ? `${title} - Prime Trees` : "Prime Trees, Wholesale Trees For Sale Near Cape Town" }),
		/* @__PURE__ */ jsxs("div", {
			className: "min-h-screen bg-nat-bg text-nat-ink font-sans selection:bg-nat-green selection:text-nat-on-dark flex flex-col",
			children: [
				/* @__PURE__ */ jsx(AppNotificationBar, {}),
				/* @__PURE__ */ jsx(AppNavigation, {}),
				/* @__PURE__ */ jsx("main", {
					className: "flex-1 w-full",
					children
				}),
				isMounted && !isErrorPage && /* @__PURE__ */ jsx("div", {
					className: "print:hidden",
					children: /* @__PURE__ */ jsx(Suspense, {
						fallback: /* @__PURE__ */ jsx("div", {
							className: "w-full bg-nat-surface-alt py-16 px-6 border-t border-nat-line",
							children: /* @__PURE__ */ jsxs("div", {
								className: "mx-auto max-w-350 grid grid-cols-1 lg:grid-cols-12 gap-8",
								children: [/* @__PURE__ */ jsx("div", { className: "lg:col-span-5 h-96 bg-nat-line/50 rounded-md" }), /* @__PURE__ */ jsx("div", { className: "lg:col-span-7 h-96 bg-nat-line/50 rounded-md" })]
							})
						}),
						children: /* @__PURE__ */ jsx(MapSection, {})
					})
				}),
				/* @__PURE__ */ jsx(AppFooter, {})
			]
		}),
		/* @__PURE__ */ jsx(QuoteDrawer, {}),
		/* @__PURE__ */ jsx(Toaster, {})
	] });
}
// resources/js/components/ui/tooltip.tsx
function TooltipProvider({ delayDuration = 0, ...props }) {
	return /* @__PURE__ */ jsx(Tooltip.Provider, {
		"data-slot": "tooltip-provider",
		delayDuration,
		...props
	});
}
// resources/js/ssr.tsx
var appName = "Prime Trees";
createServer((page) => createInertiaApp({
	page,
	render: renderToString,
	title: (title) => title ? `${title} - ${appName}` : appName,
	resolve: (name) => resolvePageComponent(`./pages/${name}.tsx`, /* #__PURE__ */ Object.assign({
		"./pages/about.tsx": () => import("./assets/about-PCj_dD1Z.js"),
		"./pages/availability-list.tsx": () => import("./assets/availability-list-DQ9t7iBU.js"),
		"./pages/error.tsx": () => import("./assets/error-B4HCaM41.js"),
		"./pages/home.tsx": () => import("./assets/home-CgHh1kj3.js"),
		"./pages/privacy-policy.tsx": () => import("./assets/privacy-policy-BKWPTZIb.js"),
		"./pages/testimonials.tsx": () => import("./assets/testimonials-CtZwoJbn.js"),
		"./pages/trees/index.tsx": () => import("./assets/trees-CPZByL5l.js"),
		"./pages/trees/show.tsx": () => import("./assets/show-DaXHMc1D.js"),
		"./pages/visit.tsx": () => import("./assets/visit-Cms-4q0M.js")
	})),
	setup: ({ App, props }) => /* @__PURE__ */ jsx(App, { ...props }),
	layout: (name) => {
		switch (true) {
			case name === "welcome": return null;
			default: return AppLayout;
		}
	},
	strictMode: true,
	withApp(app) {
		return /* @__PURE__ */ jsx(TooltipProvider, {
			delayDuration: 0,
			children: app
		});
	}
}));
export { queryParams as _, NURSERY_STATS as a, Wrapper as c, availabilityList as d, home as f, applyUrlDefaults as g, visit as h, BUYER_ROLES as i, cn as l, trees as m, resolveSiteSettings as n, SECTORS_SUPPLIED as o, testimonials as p, useSiteSettings as r, useQuoteBasket as s, main_logo_default as t, about as u };
