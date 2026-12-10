import { FixedBotanicalBg } from "@/components/app/fixed-botanical-bg";
import { type WholesalePillar } from "@/components/app/pillar-card";
import Wrapper from "@/components/app/wrapper";

const PILLARS: WholesalePillar[] = [
    {
        iconSrc: "/images/nursery/pillar-watercolor-uniformity.jpg",
        iconAlt:
            "Watercolor illustration of a specimen shade tree inside a botanical wreath",
        eyebrow: "Uniformity",
        title: "Quality & Uniformity",
        body: "Renowned for excellent service levels, consistent supply, and on-time delivery. Since its establishment in 2014, Prime Trees has grown into a leading producer of wholesale tree stock, from small trees and shrubs to huge 2000L specimens, with quality and uniformity guaranteed.",
    },
    {
        iconSrc: "/images/nursery/pillar-watercolor-horticulture.jpg",
        iconAlt:
            "Watercolor illustration of a sprouting tree branch emerging from terracotta soil",
        eyebrow: "Horticulture",
        title: "Passionate About Trees",
        body: "Prime Trees was founded by Bruce Stewart, a passionate, expert horticulturalist who understands the complexities of producing sustainable, top-grade trees of all sizes and for all applications. With over 25 years of experience, Bruce’s attention to detail is unsurpassed.",
    },
    {
        iconSrc: "/images/nursery/pillar-watercolor-logistics.jpg",
        iconAlt:
            "Watercolor illustration of a flatbed nursery delivery truck carrying a specimen tree",
        eyebrow: "Logistics",
        title: "On-time Service Delivery",
        body: "Prime Trees offers an end-to-end tree transportation and delivery service that sees trees carefully moved from our Paarl nursery and delivered exactly where they need to be, on schedule and in prime condition.",
    },
];

export function WholesalePillarsSection() {
    return (
        <section className="relative overflow-hidden bg-nat-surface nat-burned-section border-y border-nat-line py-16 md:py-20">
            <FixedBotanicalBg variant="light" />
            <Wrapper className="relative z-10">
                <div className="max-w-2xl mb-10">
                    <h2 className="font-serif-display text-3xl text-balance sm:text-4xl font-semibold tracking-tight text-nat-dark">
                        Why trade buyers partner with Prime Trees
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
                    {PILLARS.map((pillar) => (
                        <article
                            key={pillar.title}
                            className="flex flex-col rounded-lg border border-nat-line border-t-[3px] border-t-nat-accent bg-nat-bg nat-burned-card p-7"
                        >
                            <img
                                src={pillar.iconSrc}
                                alt={pillar.iconAlt}
                                loading="lazy"
                                className="mb-5 size-22 object-contain mix-blend-multiply"
                            />
                            <h3 className="font-serif-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-balance text-nat-dark">
                                {pillar.title}
                            </h3>
                            <p className="mt-3 text-[15px] leading-[1.65] text-pretty text-nat-muted">
                                {pillar.body}
                            </p>
                        </article>
                    ))}
                </div>
            </Wrapper>
        </section>
    );
}
