import Wrapper from "@/components/app/wrapper";
import { NURSERY_STATS, type NurseryStat } from "@/data/nursery-profile";

interface ProofStatBandProps {
    stats?: NurseryStat[];
}

export function ProofStatBand({ stats = NURSERY_STATS }: ProofStatBandProps) {
    return (
        <section className="border-b border-nat-line bg-nat-surface nat-burned-section">
            <Wrapper className="py-10">
                <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="border-l-2 border-nat-green/30 pl-4 flex flex-col justify-between gap-3"
                        >
                            <img
                                src={stat.iconSrc}
                                alt={stat.iconAlt}
                                loading="lazy"
                                className="size-24 object-contain mix-blend-multiply"
                            />
                            <div>
                                <dt className="text-xs font-medium uppercase tracking-[0.08em] text-nat-muted">
                                    {stat.label}
                                </dt>
                                <dd className="mt-1 font-serif-display text-2xl sm:text-3xl font-semibold text-nat-dark nat-tabular">
                                    {stat.value}
                                </dd>
                            </div>
                        </div>
                    ))}
                </dl>
            </Wrapper>
        </section>
    );
}
