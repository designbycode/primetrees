import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import { FixedBotanicalBg } from "@/components/app/fixed-botanical-bg";
import Wrapper from "@/components/app/wrapper";
import { SECTORS_SUPPLIED } from "@/data/nursery-profile";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import { trees } from "@/routes";

export function SectorsSuppliedSection() {
    const { openQuoteDrawer } = useQuoteBasket();

    return (
        <section className="relative overflow-hidden bg-nat-dark text-nat-on-dark py-16">
            <FixedBotanicalBg variant="dark" />
            <Wrapper className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-xl">
                    <p className="nat-eyebrow nat-eyebrow--on-dark mb-2">
                        Who We Supply
                    </p>
                    <h2 className="font-serif-display text-3xl font-semibold text-nat-on-dark">
                        Built for commercial &amp; estate projects
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {SECTORS_SUPPLIED.map((sector) => (
                            <span
                                key={sector}
                                className="rounded-sm border border-white/20 bg-white/[0.06] px-3 py-1 text-xs font-medium text-nat-on-dark/90"
                            >
                                {sector}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                    <Link href={trees.url()} className="nat-btn nat-btn--accent">
                        <span>Browse tree catalogue</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    <button
                        type="button"
                        onClick={openQuoteDrawer}
                        className="nat-btn nat-btn--on-dark"
                    >
                        Request a trade quote
                    </button>
                </div>
            </Wrapper>
        </section>
    );
}
