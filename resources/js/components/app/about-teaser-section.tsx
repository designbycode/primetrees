import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import Wrapper from "@/components/app/wrapper";
import { about } from "@/routes";

export function AboutTeaserSection() {
    return (
        <section className="bg-nat-surface-alt border-y border-nat-line py-16 md:py-20">
            <Wrapper className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-md border border-nat-line bg-nat-surface aspect-[4/3] shadow-[0_6px_24px_rgba(20,37,28,0.08)]">
                        <img
                            src="/images/nursery/hero-nursery.jpg"
                            alt="Prime Trees 20-hectare nursery at Mistico Farm in Paarl"
                            loading="lazy"
                            className="h-full w-full object-cover"
                        />
                    </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                    <p className="nat-eyebrow">About Prime Trees</p>
                    <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-nat-dark">
                        20 hectares of uniform wholesale stock at Mistico Farm,
                        Paarl.
                    </h2>
                    <p className="text-base text-nat-muted leading-relaxed">
                        Founded in 2014 by horticulturalist Bruce Stewart, Prime
                        Trees grows more than 80,000 mature shade, ornamental,
                        indigenous, and exotic trees with end-to-end flatbed and
                        crane delivery.
                    </p>
                    <div className="pt-2">
                        <Link
                            href={about.url()}
                            className="nat-btn nat-btn--primary"
                        >
                            <span>Read our story &amp; standards</span>
                            <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </Wrapper>
        </section>
    );
}
