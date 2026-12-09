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
import primeTreesLogo from "@/../images/prime-trees-western-cape-town-174.png";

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
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 border-b border-nat-line bg-nat-bg/95 backdrop-blur-md print:hidden">
            <Wrapper className="py-3.5 flex items-center justify-between gap-4">
                {/* Brand */}
                <Link
                    prefetch={true}
                    href={home.url()}
                    className="flex items-center gap-3 group focus-visible:outline-3 focus-visible:outline-nat-accent focus-visible:outline-offset-4 rounded-sm"
                >
                    <img
                        src={primeTreesLogo}
                        alt="Prime Trees"
                        className="h-14 sm:h-16 w-auto transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                </Link>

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
                <div className="hidden md:flex items-center gap-3">
                    <a
                        href="tel:0213005883"
                        className="hidden xl:inline-flex items-center gap-2.5 min-h-[44px] px-2 py-1 rounded-md transition-colors hover:bg-nat-green-soft/50 focus-visible:outline-3 focus-visible:outline-nat-accent focus-visible:outline-offset-3"
                    >
                        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-nat-green-soft text-nat-green">
                            <Phone className="size-4" aria-hidden="true" />
                        </span>
                        <span className="flex flex-col leading-[1.15]">
                            <span className="text-[10px] font-semibold tracking-[0.08em] uppercase text-nat-muted">
                                Sales Desk
                            </span>
                            <span className="text-sm font-semibold text-nat-dark nat-tabular">
                                021 300 5883
                            </span>
                        </span>
                    </a>

                    <button
                        type="button"
                        onClick={openQuoteDrawer}
                        className="inline-flex items-center gap-2.5 min-h-[44px] px-5 rounded-sm bg-nat-green text-nat-on-dark text-[15px] font-semibold leading-none cursor-pointer transition-colors hover:bg-nat-green-deep focus-visible:outline-3 focus-visible:outline-nat-accent focus-visible:outline-offset-3"
                    >
                        <ShoppingBag className="size-4" aria-hidden="true" />
                        <span>Request a quote</span>
                        {items.length > 0 && (
                            <>
                                <span
                                    className="w-px h-4 bg-nat-on-dark/30"
                                    aria-hidden="true"
                                />
                                <span className="text-[13px] text-nat-accent-soft nat-tabular">
                                    {items.length}
                                </span>
                            </>
                        )}
                    </button>
                </div>

                {/* Mobile Controls */}
                <div className="flex lg:hidden items-center gap-2">
                    <button
                        type="button"
                        onClick={openQuoteDrawer}
                        className="inline-flex items-center gap-1.5 rounded-sm bg-nat-green px-3 py-2.5 text-xs font-semibold text-nat-on-dark min-h-[44px]"
                    >
                        {items.length > 0 && (
                            <span className="rounded-sm bg-nat-accent px-1.5 py-0.5 text-[11px] text-white nat-tabular">
                                {items.length}
                            </span>
                        )}
                        <span>Quote</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="flex size-11 items-center justify-center rounded-sm border border-nat-line bg-nat-surface text-nat-ink hover:bg-nat-surface-alt"
                        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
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
                        <div className="mt-3 pt-3 border-t border-nat-line flex items-center justify-between px-3">
                            <a
                                href="tel:0213005883"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-nat-green nat-tabular"
                            >
                                <Phone className="size-4" />
                                021 300 5883
                            </a>
                            <span className="text-xs text-nat-muted">
                                Mon–Fri 08:00–17:00
                            </span>
                        </div>
                    </Wrapper>
                </div>
            )}
        </header>
    );
}
