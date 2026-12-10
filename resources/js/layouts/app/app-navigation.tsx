import { useState } from "react";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { Link } from "@inertiajs/react";
import {
    about,
    availabilityList,
    home,
    testimonials,
    trees,
    visit,
} from "@/routes";
import Wrapper from "@/components/app/wrapper";
import { useCurrentUrl } from "@/hooks/use-current-url";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import { useSiteSettings } from "@/hooks/use-site-settings";
import primeTreesLogo from "@/../images/main-logo.png";

const navLinks = [
    { id: "home", label: "Home", href: home.url() },
    { id: "about", label: "About", href: about.url() },
    { id: "trees", label: "Trees", href: trees.url() },
    {
        id: "availability",
        label: "Availability",
        href: availabilityList.url(),
    },
    { id: "testimonials", label: "Testimonials", href: testimonials.url() },
    { id: "delivery", label: "Delivery & Visit", href: visit.url() },
];

export default function AppNavigation() {
    const { isCurrentUrl, isCurrentOrParentUrl } = useCurrentUrl();
    const { items, openQuoteDrawer } = useQuoteBasket();
    const settings = useSiteSettings();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-3 z-40 border border-nat-accent/25 bg-linear-to-b from-nat-surface/95 via-nat-bg/95 to-nat-surface-alt/95 backdrop-blur-md shadow-[inset_0_0_20px_rgba(140,88,42,0.16),inset_0_-2px_6px_rgba(20,37,28,0.08),0_6px_20px_rgba(20,37,28,0.06)] print:hidden">
            <Wrapper className="py-3.5 pl-65! relative flex items-center justify-between gap-4">
                {/* Brand */}
                <div className="absolute -left-6">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-1 translate-y-1 rounded-xl -skew-x-18 bg-linear-to-br from-nat-green via-nat-in-stock to-nat-green-deep shadow-[0_0_24px_rgba(31,77,54,0.45)]"
                    />
                    <Link
                        prefetch={true}
                        href={home.url()}
                        className="relative z-10 flex items-center gap-3 group px-12 rounded-xl -skew-x-18 border border-nat-green/25 bg-linear-to-b from-nat-surface/95 via-nat-bg/95 to-nat-surface-alt/95 backdrop-blur-md shadow-[inset_0_0_20px_rgba(140,88,42,0.16),inset_0_-2px_6px_rgba(20,37,28,0.08),0_6px_20px_rgba(20,37,28,0.06)]"
                    >
                        <img
                            src={primeTreesLogo}
                            alt="Prime Trees"
                            className="h-24 skew-x-18"
                        />
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav
                    aria-label="Primary"
                    className="hidden lg:flex items-center gap-7"
                >
                    {navLinks.map((link) => {
                        const isActive =
                            link.href === home.url()
                                ? isCurrentUrl(link.href)
                                : isCurrentOrParentUrl(link.href);

                        return (
                            <Link
                                key={link.id}
                                prefetch={true}
                                href={link.href}
                                aria-current={isActive ? "page" : undefined}
                                className={`text-sm font-medium transition-colors py-1 border-b-2 ${
                                    isActive
                                        ? "border-nat-green text-nat-dark"
                                        : "border-transparent text-nat-muted hover:text-nat-dark"
                                }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Desktop Actions */}
                <div className="hidden md:flex ml-auto lg:ml-0 items-center gap-3">
                    <a
                        href={settings.phoneHref}
                        className="hidden xl:inline-flex items-center gap-2.5 min-h-11 px-2 py-1 rounded-xl transition-colors hover:bg-nat-green-soft/50 focus-visible:outline-3 focus-visible:outline-nat-accent focus-visible:outline-offset-3"
                    >
                        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-nat-green-soft text-nat-green">
                            <Phone className="size-4" aria-hidden="true" />
                        </span>
                        <span className="flex flex-col leading-[1.15]">
                            <span className="text-[10px] font-semibold tracking-[0.08em] uppercase text-nat-muted">
                                Sales Desk
                            </span>
                            <span className="text-sm font-semibold text-nat-dark nat-tabular">
                                {settings.phone}
                            </span>
                        </span>
                    </a>

                    <button
                        type="button"
                        onClick={openQuoteDrawer}
                        className="inline-flex items-center gap-2.5 min-h-[44px] px-5 rounded-sm bg-nat-accent text-white text-[15px] font-semibold leading-none cursor-pointer transition-colors hover:bg-[#9e5225] focus-visible:outline-3 focus-visible:outline-nat-accent focus-visible:outline-offset-3"
                    >
                        <ShoppingBag className="size-4" aria-hidden="true" />
                        <span>Request a quote</span>
                        {items.length > 0 && (
                            <>
                                <span
                                    className="w-px h-4 bg-white/30"
                                    aria-hidden="true"
                                />
                                <span className="text-[13px] text-white/90 nat-tabular">
                                    {items.length}
                                </span>
                            </>
                        )}
                    </button>
                </div>

                {/* Mobile Controls */}
                <div className="flex lg:hidden ml-auto md:ml-0 items-center gap-2">
                    <button
                        type="button"
                        onClick={openQuoteDrawer}
                        className="md:hidden inline-flex items-center gap-1.5 rounded-sm bg-nat-accent px-3 py-2.5 text-xs font-semibold text-white min-h-[44px] cursor-pointer hover:bg-[#9e5225]"
                    >
                        <ShoppingBag className="size-3.5" aria-hidden="true" />
                        <span>Quote</span>
                        {items.length > 0 && (
                            <span className="rounded-sm bg-white/20 px-1.5 py-0.5 text-[11px] text-white nat-tabular">
                                {items.length}
                            </span>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="flex size-11 items-center justify-center rounded-sm border border-nat-line bg-nat-surface text-nat-ink hover:bg-nat-surface-alt"
                        aria-label={
                            isMobileMenuOpen ? "Close menu" : "Open menu"
                        }
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? (
                            <X className="size-5" />
                        ) : (
                            <Menu className="size-5" />
                        )}
                    </button>
                </div>
            </Wrapper>

            {/* Mobile Dropdown */}
            {isMobileMenuOpen && (
                <div className="lg:hidden border-t border-nat-line bg-nat-bg">
                    <Wrapper className="py-4 flex flex-col gap-1">
                        {navLinks.map((link) => {
                            const isActive =
                                link.href === home.url()
                                    ? isCurrentUrl(link.href)
                                    : isCurrentOrParentUrl(link.href);
                            return (
                                <Link
                                    key={link.id}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`px-3 py-3 rounded-sm text-base font-medium min-h-[44px] flex items-center ${
                                        isActive
                                            ? "bg-nat-green-soft text-nat-green-deep"
                                            : "text-nat-ink hover:bg-nat-surface-alt"
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                        <button
                            type="button"
                            onClick={() => {
                                setIsMobileMenuOpen(false);
                                openQuoteDrawer();
                            }}
                            className="mt-2 md:hidden inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-sm bg-nat-accent text-white text-sm font-semibold hover:bg-[#9e5225] transition-colors"
                        >
                            <ShoppingBag className="size-4" aria-hidden="true" />
                            <span>Request a quote</span>
                            {items.length > 0 && (
                                <span className="rounded-sm bg-white/20 px-1.5 py-0.5 text-xs text-white nat-tabular">
                                    {items.length}
                                </span>
                            )}
                        </button>
                        <div className="mt-3 pt-3 border-t border-nat-line flex items-center justify-between px-3">
                            <a
                                href={settings.phoneHref}
                                className="inline-flex items-center gap-2 text-sm font-semibold text-nat-green nat-tabular"
                            >
                                <Phone className="size-4" />
                                {settings.phone}
                            </a>
                            <span className="text-xs text-nat-muted">
                                {settings.weekday_hours}
                            </span>
                        </div>
                    </Wrapper>
                </div>
            )}
        </header>
    );
}
