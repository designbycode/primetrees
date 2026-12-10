import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import Wrapper from "@/components/app/wrapper";
import { availabilityList } from "@/routes";

export function SaliAccreditationSection() {
    return (
        <section className="bg-nat-bg nat-burned-section py-14 md:py-16">
            <Wrapper className="flex flex-col md:flex-row md:items-center justify-between gap-6 sali-wipe">
                <div className="flex items-center gap-5">
                    <img
                        src="/images/nursery/sali-badge.png"
                        alt="SALI Member"
                        className="h-14 w-auto rounded-sm bg-nat-dark p-2 shrink-0"
                        loading="lazy"
                    />
                    <div>
                        <h2 className="font-serif-display text-2xl font-semibold text-nat-dark">
                            Proud member of SALI
                        </h2>
                        <p className="text-sm text-nat-muted">
                            South African Landscaping Institute, committed to
                            consistent nursery standards and reliable supply.
                        </p>
                    </div>
                </div>

                <Link
                    href={availabilityList.url()}
                    className="nat-btn nat-btn--primary shrink-0 sali-cta"
                >
                    <span>View availability list</span>
                    <ArrowRight
                        className="size-4 sali-cta-arrow"
                        aria-hidden="true"
                    />
                </Link>
            </Wrapper>
        </section>
    );
}
