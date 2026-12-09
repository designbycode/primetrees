import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import { WatercolorInsetFrame } from "@/components/app/watercolor-inset-frame";
import Wrapper from "@/components/app/wrapper";
import { availabilityList } from "@/routes";

export function AvailabilityCalloutSection() {
    return (
        <section className="bg-nat-surface border-t border-nat-line py-12 md:py-16">
            <Wrapper>
                <WatercolorInsetFrame innerClassName="px-6 py-8 sm:px-9 sm:py-10 md:px-12 md:py-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-5 max-w-3xl">
                            <img
                                src="/images/nursery/availability-watercolor-ledger.jpg"
                                alt="Watercolor illustration of a wholesale tree availability ledger"
                                loading="lazy"
                                className="size-24 shrink-0 object-contain mix-blend-multiply"
                            />
                            <div>
                                <p className="nat-eyebrow nat-eyebrow--accent mb-2">
                                    Live Wholesale Stock
                                </p>
                                <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-nat-dark">
                                    Need current container quantities and sizes?
                                </h2>
                                <p className="mt-2 text-sm sm:text-base text-nat-muted">
                                    Search our live availability list by
                                    species, container volume, and stock status,
                                    or download a CSV copy for your tender
                                    schedule.
                                </p>
                            </div>
                        </div>

                        <Link
                            href={availabilityList.url()}
                            className="nat-btn nat-btn--primary shrink-0"
                        >
                            <span>Open Availability List</span>
                            <ArrowRight
                                className="size-4"
                                aria-hidden="true"
                            />
                        </Link>
                    </div>
                </WatercolorInsetFrame>
            </Wrapper>
        </section>
    );
}
