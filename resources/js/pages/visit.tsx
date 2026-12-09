import { DeliveryLogisticsCard } from "@/components/app/delivery-logistics-card";
import { NurseryDetailsCard } from "@/components/app/nursery-details-card";
import { PageHeader } from "@/components/app/page-header";
import { FixedBotanicalBg } from "@/components/app/fixed-botanical-bg";
import { VisitEnquiryFormCard } from "@/components/app/visit-enquiry-form-card";
import Wrapper from "@/components/app/wrapper";

export default function VisitPage() {
    return (
        <section className="relative overflow-hidden bg-nat-bg">
            <FixedBotanicalBg variant="light" />
            <Wrapper className="relative z-10 py-10 md:py-14">
                <PageHeader
                    badgeText="Logistics, Delivery & Nursery Tours"
                    title="Delivery & nursery visits"
                    description="Visitors are welcome at Mistico Farm in Paarl to tour our 20-hectare nursery, inspect uniform batches, or arrange end-to-end flatbed and crane-assisted delivery to your site."
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    <div className="lg:col-span-5 space-y-6">
                        <NurseryDetailsCard />
                        <DeliveryLogisticsCard />
                    </div>

                    <VisitEnquiryFormCard />
                </div>
            </Wrapper>
        </section>
    );
}
