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
import { useQuoteBasket } from "@/hooks/use-quote-basket";

export default function AppFooter() {
    const { openQuoteDrawer } = useQuoteBasket();

    return (
        <footer className="bg-nat-dark text-nat-on-dark border-t border-white/10 mt-auto w-full print:hidden">
            <Wrapper className="py-14 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
                    {/* Brand & Summary */}
                    <div className="md:col-span-4 space-y-4">
                        <div>
                            <span className="font-serif-display text-2xl font-semibold text-nat-on-dark">
                                Prime Trees
                            </span>
                            <p className="mt-1 text-xs uppercase tracking-[0.12em] text-nat-on-dark-muted">
                                Wholesale Nursery · Est. 2014
                            </p>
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
                            <span className="text-xs text-nat-on-dark/70">
                                Member of the South African Landscaping Institute
                            </span>
                        </div>
                    </div>

                    {/* Nursery Contact & Hours */}
                    <div className="md:col-span-3 space-y-3 text-sm">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-nat-on-dark-muted">
                            Nursery &amp; Hours
                        </h3>
                        <address className="not-italic text-nat-on-dark/85 leading-relaxed">
                            Mistico Equestrian Centre
                            <br />
                            R312, Suid-Agter-Paarl Rd
                            <br />
                            Paarl, 7630, Western Cape
                        </address>
                        <div className="space-y-1 text-nat-on-dark/85 nat-tabular">
                            <p>
                                Phone:{" "}
                                <a
                                    href="tel:0213005883"
                                    className="font-semibold text-nat-on-dark hover:underline"
                                >
                                    021 300 5883
                                </a>
                            </p>
                            <p>
                                Email:{" "}
                                <a
                                    href="mailto:bruce@primetrees.co.za"
                                    className="hover:underline"
                                >
                                    bruce@primetrees.co.za
                                </a>
                            </p>
                        </div>
                        <div className="pt-1 text-xs text-nat-on-dark/70 space-y-0.5">
                            <p>Monday to Friday: 08:00 – 17:00</p>
                            <p>Saturday &amp; Sunday: Closed</p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="md:col-span-2 space-y-3 text-sm">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-nat-on-dark-muted">
                            Pages
                        </h3>
                        <ul className="space-y-2 text-nat-on-dark/85">
                            <li>
                                <Link href={home.url()} className="hover:text-white transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href={about.url()} className="hover:text-white transition-colors">
                                    About Prime Trees
                                </Link>
                            </li>
                            <li>
                                <Link href={trees.url()} className="hover:text-white transition-colors">
                                    View Our Trees
                                </Link>
                            </li>
                            <li>
                                <Link href={availabilityList.url()} className="hover:text-white transition-colors">
                                    Availability List
                                </Link>
                            </li>
                            <li>
                                <Link href={testimonials.url()} className="hover:text-white transition-colors">
                                    Testimonials
                                </Link>
                            </li>
                            <li>
                                <Link href={visit.url()} className="hover:text-white transition-colors">
                                    Delivery &amp; Visits
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Trade Enquiry Prompt */}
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

                {/* Bottom Legal & Social */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-nat-on-dark/65">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <span>
                            &copy; {new Date().getFullYear()} Prime Trees. All
                            Rights Reserved.
                        </span>
                        <Link
                            href={privacyPolicy.url()}
                            className="hover:text-nat-on-dark underline-offset-2 hover:underline"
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
            </Wrapper>
        </footer>
    );
}
