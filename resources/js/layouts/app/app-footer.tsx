import { Link } from "@inertiajs/react";
import {
    about,
    availabilityList,
    home,
    privacyPolicy,
    testimonials,
    trees,
    visit,
} from "@/routes";
import Wrapper from "@/components/app/wrapper";
import { NURSERY_CONTACT } from "@/data/nursery-profile";
import { useQuoteBasket } from "@/hooks/use-quote-basket";

export default function AppFooter() {
    const { openQuoteDrawer } = useQuoteBasket();

    return (
        <footer className="bg-nat-dark text-nat-on-dark border-t border-white/10 mt-auto w-full print:hidden">
            <Wrapper className="py-14 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
                    <div className="md:col-span-4 space-y-4">
                        <div>
                            <span className="font-serif-display text-2xl font-semibold text-nat-on-dark">
                                Prime Trees
                            </span>
                            <p className="font-serif-display italic text-sm text-nat-on-dark-muted mt-1">
                                Grown in the Winelands · 100L – 2000L
                            </p>
                            <div
                                className="mt-2.5 h-0.5 w-12 bg-nat-accent"
                                aria-hidden="true"
                            />
                        </div>
                        <p className="text-sm text-nat-on-dark/80 leading-relaxed max-w-sm">
                            Producing and supplying uniform shade, ornamental,
                            indigenous, and exotic trees from 100L to 2000L for
                            landscape architects, contractors, developers,
                            municipalities, and the public.
                        </p>
                        <div className="pt-2 flex items-center gap-4">
                            <img
                                src="/images/nursery/sali-badge.png"
                                alt="SALI Member"
                                className="h-10 w-auto opacity-90 brightness-110"
                                loading="lazy"
                            />
                            <span className="text-xs text-nat-on-dark/75">
                                Member of the South African Landscaping
                                Institute
                            </span>
                        </div>
                    </div>

                    <div className="md:col-span-3 space-y-3 text-sm">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-nat-on-dark-muted">
                            Nursery &amp; Hours
                        </h3>
                        <address className="not-italic text-nat-on-dark/85 leading-relaxed">
                            {NURSERY_CONTACT.farmName}
                            <br />
                            {NURSERY_CONTACT.street}
                            <br />
                            {NURSERY_CONTACT.cityPostal}
                        </address>
                        <div className="space-y-1 text-nat-on-dark/85 nat-tabular">
                            <p>
                                Phone:{" "}
                                <a
                                    href={NURSERY_CONTACT.phoneHref}
                                    className="font-semibold text-nat-on-dark hover:underline"
                                >
                                    {NURSERY_CONTACT.phoneDisplay}
                                </a>
                            </p>
                            <p>
                                Email:{" "}
                                <a
                                    href={NURSERY_CONTACT.emailHref}
                                    className="hover:underline"
                                >
                                    {NURSERY_CONTACT.email}
                                </a>
                            </p>
                        </div>
                        <div className="pt-1 text-xs text-nat-on-dark/75 space-y-0.5 nat-tabular">
                            <p>{NURSERY_CONTACT.weekdayHours}</p>
                            <p>{NURSERY_CONTACT.weekendHours}</p>
                        </div>
                    </div>

                    <div className="md:col-span-2 space-y-3 text-sm">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-nat-on-dark-muted">
                            Pages
                        </h3>
                        <ul className="space-y-2 text-nat-on-dark/85">
                            <li>
                                <Link
                                    href={home.url()}
                                    className="hover:text-white transition-colors"
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={about.url()}
                                    className="hover:text-white transition-colors"
                                >
                                    About Prime Trees
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={trees.url()}
                                    className="hover:text-white transition-colors"
                                >
                                    View Our Trees
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={availabilityList.url()}
                                    className="hover:text-white transition-colors"
                                >
                                    Availability List
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={testimonials.url()}
                                    className="hover:text-white transition-colors"
                                >
                                    Testimonials
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={visit.url()}
                                    className="hover:text-white transition-colors"
                                >
                                    Delivery &amp; Visits
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="md:col-span-3 space-y-3">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-nat-on-dark-muted">
                            Delivery Regions
                        </h3>
                        <p className="text-sm text-nat-on-dark/80 leading-relaxed">
                            Dedicated flatbed and crane-offload delivery across
                            Cape Town, Paarl, Stellenbosch, the Western Cape,
                            and bulk national projects.
                        </p>
                        <div className="pt-2">
                            <button
                                type="button"
                                onClick={openQuoteDrawer}
                                className="nat-btn nat-btn--on-dark w-full sm:w-auto"
                            >
                                Request a trade quote
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-6 flex flex-col gap-4 text-xs text-nat-on-dark/75">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                            <span>
                                &copy; {new Date().getFullYear()} Prime Trees. All
                                Rights Reserved.
                            </span>
                            <Link
                                href={privacyPolicy.url()}
                                className="hover:text-nat-on-dark underline-offset-4 hover:underline"
                            >
                                Privacy Policy
                            </Link>
                        </div>
                        <div className="flex items-center gap-6">
                            <a
                                href="https://www.facebook.com/primetrees/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-nat-on-dark transition-colors"
                            >
                                Facebook
                            </a>
                            <a
                                href="https://www.instagram.com/primetrees/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-nat-on-dark transition-colors"
                            >
                                Instagram
                            </a>
                            <a
                                href="https://www.youtube.com/channel/UC7mM3h6d8v6W2k9M3h6d8v6"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-nat-on-dark transition-colors"
                            >
                                YouTube
                            </a>
                        </div>
                    </div>
                    <div className="pt-3.5 border-t border-white/10 text-nat-on-dark/70">
                        Designed and developed by{" "}
                        <a
                            href="https://designbycode.co.za"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-nat-on-dark/90 hover:underline underline-offset-4"
                        >
                            designbycode
                        </a>
                    </div>
                </div>
            </Wrapper>
        </footer>
    );
}
