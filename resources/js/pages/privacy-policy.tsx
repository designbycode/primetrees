import Wrapper from "@/components/app/wrapper";
import { PageHeader } from "@/components/app/page-header";
import { FixedBotanicalBg } from "@/components/app/fixed-botanical-bg";
import { useSiteSettings } from "@/hooks/use-site-settings";

export default function PrivacyPolicyPage() {
    const settings = useSiteSettings();
    return (
        <section className="relative overflow-hidden bg-nat-bg">
            <FixedBotanicalBg variant="light" />
            <Wrapper className="relative z-10 py-10 md:py-14 max-w-4xl">
            <PageHeader
                badgeText="Legal & Data Protection"
                title="Privacy policy"
                description="How Prime Trees collects, uses, and protects your contact and trade enquiry information."
            />

            <div className="rounded-md border border-nat-line bg-nat-surface nat-burned-card p-6 sm:p-10 space-y-6 text-sm sm:text-base text-nat-muted leading-relaxed">
                <section className="space-y-2">
                    <h2 className="font-serif-display text-xl font-semibold text-nat-dark">
                        1. Information we collect
                    </h2>
                    <p>
                        When you submit a quote request, nursery tour booking,
                        or trade enquiry on Prime Trees, we collect only the
                        details needed to respond to your request: your name,
                        company or practice name, role, phone number, email
                        address, delivery area, and requested tree species or
                        quantities.
                    </p>
                </section>

                <section className="space-y-2">
                    <h2 className="font-serif-display text-xl font-semibold text-nat-dark">
                        2. How we use your information
                    </h2>
                    <p>
                        Your details are used solely by the Prime Trees sales
                        and logistics team to prepare wholesale quotations,
                        confirm stock availability, coordinate nursery visits at
                        Mistico Farm, and arrange tree deliveries. We do not
                        sell or rent client contact details to third parties.
                    </p>
                </section>

                <section className="space-y-2">
                    <h2 className="font-serif-display text-xl font-semibold text-nat-dark">
                        3. Data storage &amp; POPIA compliance
                    </h2>
                    <p>
                        Prime Trees handles personal information in accordance
                        with the Protection of Personal Information Act (POPIA)
                        of South Africa. Quote basket items saved in your
                        browser remain locally on your device until you submit
                        an enquiry or clear your basket.
                    </p>
                </section>

                <section className="space-y-2">
                    <h2 className="font-serif-display text-xl font-semibold text-nat-dark">
                        4. Contact us
                    </h2>
                    <p>
                        To request access to, correction of, or deletion of your
                        contact records, please contact our Paarl office at{" "}
                        <a
                            href={settings.emailHref}
                            className="font-medium text-nat-green hover:underline"
                        >
                            {settings.email}
                        </a>{" "}
                        or call{" "}
                        <a
                            href={settings.phoneHref}
                            className="font-medium text-nat-green hover:underline nat-tabular"
                        >
                            {settings.phone}
                        </a>
                        .
                    </p>
                </section>
            </div>
            </Wrapper>
        </section>
    );
}
