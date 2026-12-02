import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import { availabilityList } from "@/routes";
import Wrapper from "@/components/app/wrapper";
import { useQuoteBasket } from "@/hooks/use-quote-basket";

export default function Hero() {
    const { openQuoteDrawer } = useQuoteBasket();

    return (
        <section className="relative w-full overflow-hidden bg-nat-dark text-nat-on-dark">
            {/* Full-bleed nursery photograph */}
            <img
                src="/images/nursery/hero-nursery.jpg"
                alt="Rows of mature wholesale trees growing at Prime Trees Nursery in Paarl"
                className="absolute inset-0 h-full w-full object-cover object-center"
                fetchPriority="high"
            />

            {/* Dark gradient overlay for WCAG AA text legibility */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-nat-dark/92 via-nat-dark/75 to-nat-dark/40"
            />

            <Wrapper className="relative z-10 py-20 sm:py-28 lg:py-36">
                <div className="max-w-3xl">
                    <p className="nat-eyebrow nat-eyebrow--on-dark mb-4">
                        Paarl Wholesale Tree Nursery · Est. 2014
                    </p>

                    <h1
                        className="font-serif-display font-medium tracking-[-0.02em] leading-[1.06] text-nat-on-dark"
                        style={{ fontSize: "clamp(2.5rem, 5.4vw, 4.5rem)" }}
                    >
                        Wholesale trees in bulk quantities, grown for
                        landscapes.
                    </h1>

                    <p className="mt-5 text-base sm:text-lg text-nat-on-dark/90 leading-relaxed max-w-2xl">
                        Prime Trees produces and supplies uniform, top-grade
                        trees and shrubs from 100L to 2000L for landscape
                        architects, contractors, property developers, schools,
                        and municipalities, as well as 2000L mature trees to the
                        public.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link
                            href={availabilityList.url()}
                            className="nat-btn nat-btn--accent"
                        >
                            <span>View availability</span>
                            <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>

                        <button
                            type="button"
                            onClick={openQuoteDrawer}
                            className="nat-btn nat-btn--on-dark"
                        >
                            Request a quote
                        </button>
                    </div>
                </div>
            </Wrapper>
        </section>
    );
}
