import { Link } from "@inertiajs/react";
import { FixedBotanicalBg } from "@/components/app/fixed-botanical-bg";
import { PageHeader } from "@/components/app/page-header";
import { SectorsSuppliedSection } from "@/components/app/sectors-supplied-section";
import { TestimonialsGridSection } from "@/components/app/testimonials-grid-section";
import Wrapper from "@/components/app/wrapper";
import { type NurseryTestimonial } from "@/data/nursery-profile";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import { availabilityList } from "@/routes";

interface TestimonialsPageProps {
    testimonials?: NurseryTestimonial[];
}

export default function TestimonialsPage({
    testimonials = [],
}: TestimonialsPageProps) {
    const { openQuoteDrawer } = useQuoteBasket();

    return (
        <>
            <section className="relative overflow-hidden bg-nat-bg">
                <FixedBotanicalBg variant="light" />
                <Wrapper className="relative z-10 py-10 md:py-14">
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

                    <TestimonialsGridSection testimonials={testimonials} />
                </Wrapper>
            </section>

            <SectorsSuppliedSection />
        </>
    );
}
