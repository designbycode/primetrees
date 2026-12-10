import { Link } from "@inertiajs/react";
import { FixedBotanicalBg } from "@/components/app/fixed-botanical-bg";
import { MisticoStorySection } from "@/components/app/mistico-story-section";
import { PageHeader } from "@/components/app/page-header";
import { SaliAccreditationSection } from "@/components/app/sali-accreditation-section";
import { WholesalePillarsSection } from "@/components/app/wholesale-pillars-section";
import Wrapper from "@/components/app/wrapper";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import { visit } from "@/routes";

export default function AboutPage() {
    const { openQuoteDrawer } = useQuoteBasket();

    return (
        <>
            <section className="relative overflow-hidden bg-nat-bg">
                <FixedBotanicalBg variant="light" />
                <Wrapper className="relative py-10 md:py-14">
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

                    <MisticoStorySection />
                </Wrapper>
            </section>

            <WholesalePillarsSection />

            <SaliAccreditationSection />
        </>
    );
}
