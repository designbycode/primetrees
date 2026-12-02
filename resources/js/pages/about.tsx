import { Link } from "@inertiajs/react";
import { ArrowRight, Award, Sprout, Truck } from "lucide-react";
import Wrapper from "@/components/app/wrapper";
import { PageHeader } from "@/components/app/page-header";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import { availabilityList, visit } from "@/routes";

const PILLARS = [
    {
        icon: Award,
        eyebrow: "Uniformity",
        title: "Quality & Uniformity",
        body: "Renowned for excellent service levels, consistent supply, and on-time delivery. Since its establishment in 2014, Prime Trees has grown into a leading producer of wholesale tree stock, from small trees and shrubs to huge 2000L specimens, with quality and uniformity guaranteed.",
    },
    {
        icon: Sprout,
        eyebrow: "Horticulture",
        title: "Passionate About Trees",
        body: "Prime Trees was founded by Bruce Stewart, a passionate, expert horticulturalist who understands the complexities of producing sustainable, top-grade trees of all sizes and for all applications. With over 25 years of experience, Bruce’s attention to detail is unsurpassed.",
    },
    {
        icon: Truck,
        eyebrow: "Logistics",
        title: "On-time Service Delivery",
        body: "Prime Trees offers an end-to-end tree transportation and delivery service that sees trees carefully moved from our Paarl nursery and delivered exactly where they need to be, on schedule and in prime condition.",
    },
];

const STATS = [
    { value: "2014", label: "Established in Paarl" },
    { value: "20+ ha", label: "Mistico Farm nursery" },
    { value: "80,000+", label: "Mature trees in stock" },
    { value: "100L–2000L", label: "Container sizes" },
];

export default function AboutPage() {
    const { openQuoteDrawer } = useQuoteBasket();

    return (
        <>
            <Wrapper className="py-10 md:py-14">
                <PageHeader
                    badgeText="Wholesale Nursery · Est. 2014"
                    title="About Prime Trees"
                    description="Nestled between the picturesque mountain ranges of the Paarl region is Mistico Farm, home to over 20 hectares of uniform shade, ornamental, indigenous, and exotic trees."
                    actions={
                        <>
                            <Link
                                href={visit.url()}
                                className="nat-btn nat-btn--primary"
                            >
                                Schedule a nursery tour
                            </Link>
                            <button
                                type="button"
                                onClick={openQuoteDrawer}
                                className="nat-btn nat-btn--secondary"
                            >
                                Request a quote
                            </button>
                        </>
                    }
                />

                {/* Mistico Farm Story */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    <div className="lg:col-span-6">
                        <div className="overflow-hidden rounded-md border border-nat-line bg-nat-surface-alt aspect-[4/3] shadow-[0_6px_24px_rgba(20,37,28,0.08)]">
                            <img
                                src="/images/nursery/hero-nursery.jpg"
                                alt="Rows of wholesale trees growing at Mistico Farm in Paarl"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-6 space-y-5">
                        <p className="nat-eyebrow">Mistico Farm, Paarl</p>
                        <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-nat-dark">
                            Over 80,000 mature trees growing in prime Winelands
                            conditions.
                        </h2>
                        <div className="space-y-4 text-base text-nat-muted leading-relaxed">
                            <p>
                                Prime Trees produces and supplies quality trees
                                and shrubs in large volumes of the same specimen
                                and consistency, from 100L up to 2000L, to
                                landscape architects, contractors, property
                                developers, schools, and municipalities at
                                wholesale prices, as well as 2000L mature trees
                                directly to the public.
                            </p>
                            <p>
                                Visitors are welcome at the farm nursery to take
                                a tour of the facilities, tag matching specimens
                                for upcoming developments, or browse our
                                extensive range of trees on offer.
                            </p>
                        </div>

                        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-nat-line">
                            {STATS.map((s) => (
                                <div key={s.label}>
                                    <dt className="text-xs text-nat-muted">
                                        {s.label}
                                    </dt>
                                    <dd className="font-serif-display text-xl font-semibold text-nat-dark nat-tabular">
                                        {s.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </Wrapper>

            {/* Three Wholesale Pillars */}
            <section className="bg-nat-surface border-y border-nat-line py-16 md:py-20">
                <Wrapper>
                    <div className="max-w-2xl mb-12">
                        <p className="nat-eyebrow mb-2.5">
                            Wholesale Standards
                        </p>
                        <h2 className="font-serif-display text-3xl text-balance sm:text-4xl font-semibold tracking-tight text-nat-dark">
                            Why trade buyers partner with Prime Trees
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                        {PILLARS.map((pillar) => (
                            <article
                                key={pillar.title}
                                className="flex flex-col border-t-2 border-nat-green pt-6"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <span className="nat-eyebrow">
                                        {pillar.eyebrow}
                                    </span>
                                    <pillar.icon
                                        className="size-5 text-nat-green"
                                        strokeWidth={1.75}
                                        aria-hidden="true"
                                    />
                                </div>
                                <h3 className="font-serif-display text-xl font-semibold text-nat-dark">
                                    {pillar.title}
                                </h3>
                                <p className="mt-3 text-sm sm:text-base text-nat-muted leading-relaxed">
                                    {pillar.body}
                                </p>
                            </article>
                        ))}
                    </div>
                </Wrapper>
            </section>

            {/* SALI & Availability CTA */}
            <section className="bg-nat-bg py-14 md:py-16">
                <Wrapper className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-5">
                        <img
                            src="/images/nursery/sali-badge.png"
                            alt="SALI Member"
                            className="h-14 w-auto rounded-sm bg-nat-dark p-2 shrink-0"
                            loading="lazy"
                        />
                        <div>
                            <p className="nat-eyebrow mb-1">
                                Industry Accreditation
                            </p>
                            <h2 className="font-serif-display text-2xl font-semibold text-nat-dark">
                                Proud member of SALI
                            </h2>
                            <p className="text-sm text-nat-muted">
                                South African Landscaping Institute, committed
                                to consistent nursery standards and reliable
                                supply.
                            </p>
                        </div>
                    </div>

                    <Link
                        href={availabilityList.url()}
                        className="nat-btn nat-btn--primary shrink-0"
                    >
                        <span>View availability list</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                </Wrapper>
            </section>
        </>
    );
}
