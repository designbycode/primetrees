import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import Wrapper from "@/components/app/wrapper";
import { PageHeader } from "@/components/app/page-header";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import { availabilityList, trees } from "@/routes";

const TESTIMONIALS = [
    {
        company: "Alan Dawson Gardens",
        author: "Alan Dawson",
        avatar: "/images/nursery/testimonial-alan-dawson.jpg",
        quote: "In striving to give the best landscape service and experience that we at Alan Dawson Gardens can give, it is vital that we align ourselves with good quality nurseries, suppliers and subcontractors. In Prime Trees, we have found an incredible partner that delivers on all levels all the time. The service and personal attention that we receive are simply outstanding. The trees we receive on-site are always of an incredible standard and quality. The full service that we receive from Prime Trees from order to planting and aftercare is commendable.",
    },
    {
        company: "Paarman Landscapes",
        author: "Clayton Laue",
        avatar: "/images/nursery/testimonial-paarman.jpg",
        quote: "As the owner of Paarman Landscapes, I have built good relationships with suppliers over the past 27 years. Bruce at Prime Trees is no exception. Nothing is too much trouble and service delivery is a key component of Bruce’s success. We have received great stock over the past years and Prime Trees can be proud of the continued quality they produce. I can trust that large trees for reasonable pricing are always a given.",
    },
    {
        company: "Peninsula Landscaping",
        author: "Que",
        avatar: "/images/nursery/testimonial-peninsula.jpg",
        quote: "Peninsula Landscaping has nothing but great experience dealing with Prime Trees. Excellent sales service and advice, including sending photos just to know what we are getting before delivery. They always deliver trees in good standard and perfect condition. Prime Trees are always on time when delivering and they inform us if they cannot make delivery as agreed on. Their prices are very good.",
    },
    {
        company: "Ross McGill Landscaping & Irrigation",
        author: "Susan Whisken",
        avatar: "/images/nursery/testimonial-ross-mcgill.jpg",
        quote: "Prime Trees are always a pleasure to deal with. Friendly service and healthy, well-grown trees. We are confident when we order from them.",
    },
    {
        company: "VIP Gardens",
        author: "Janet van der Merwe",
        avatar: "/images/nursery/testimonial-vip-gardens.jpg",
        quote: "During the past few years we, at VIP Gardens, have been working with Bruce Stewart on quite a few corporate landscaping projects. We can say that we have always been satisfied with your services as well as your high quality and good value for money trees. I strongly recommend your company and am looking forward to working with Prime Trees again in the future.",
    },
];

const SECTORS = [
    "Landscape Architects",
    "Landscape Contractors",
    "Property Developers",
    "Municipalities",
    "Schools & Campuses",
    "Private Estates (2000L Mature)",
];

export default function TestimonialsPage() {
    const { openQuoteDrawer } = useQuoteBasket();

    return (
        <>
            <Wrapper className="py-10 md:py-14">
                <PageHeader
                    badgeText="Trade Proof & Client Feedback"
                    title="What clients say about us"
                    description="Long-standing partnerships with leading Western Cape landscape contractors, designers, and commercial developers built on uniform stock and on-time delivery."
                    actions={
                        <>
                            <Link
                                href={availabilityList.url()}
                                className="nat-btn nat-btn--secondary"
                            >
                                View availability
                            </Link>
                            <button
                                type="button"
                                onClick={openQuoteDrawer}
                                className="nat-btn nat-btn--primary"
                            >
                                Request a quote
                            </button>
                        </>
                    }
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {TESTIMONIALS.map((t) => (
                        <figure
                            key={t.company}
                            className="flex flex-col justify-between rounded-md border border-nat-line bg-nat-surface p-6 sm:p-8 shadow-[0_2px_12px_rgba(20,37,28,0.04)]"
                        >
                            <blockquote className="text-base text-nat-ink leading-relaxed">
                                &ldquo;{t.quote}&rdquo;
                            </blockquote>

                            <figcaption className="mt-6 pt-5 border-t border-nat-line flex items-center gap-4">
                                <img
                                    src={t.avatar}
                                    alt={t.company}
                                    loading="lazy"
                                    className="size-12 rounded-full object-cover border border-nat-line shrink-0"
                                />
                                <div>
                                    <div className="font-serif-display text-base font-semibold text-nat-dark">
                                        {t.company}
                                    </div>
                                    <div className="text-xs font-medium text-nat-muted">
                                        {t.author}
                                    </div>
                                </div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </Wrapper>

            {/* Sectors Supplied */}
            <section className="bg-nat-dark text-nat-on-dark py-16">
                <Wrapper className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="max-w-xl">
                        <p className="nat-eyebrow nat-eyebrow--on-dark mb-2">
                            Who We Supply
                        </p>
                        <h2 className="font-serif-display text-3xl font-semibold text-nat-on-dark">
                            Trusted across commercial, civic, and residential
                            landscapes.
                        </h2>
                        <div className="mt-5 flex flex-wrap gap-2">
                            {SECTORS.map((sector) => (
                                <span
                                    key={sector}
                                    className="rounded-sm border border-white/20 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-nat-on-dark"
                                >
                                    {sector}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3 shrink-0">
                        <Link
                            href={trees.url()}
                            className="nat-btn nat-btn--on-dark"
                        >
                            <span>Browse tree directory</span>
                            <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                        <button
                            type="button"
                            onClick={openQuoteDrawer}
                            className="nat-btn nat-btn--accent"
                        >
                            Request a quote
                        </button>
                    </div>
                </Wrapper>
            </section>
        </>
    );
}
