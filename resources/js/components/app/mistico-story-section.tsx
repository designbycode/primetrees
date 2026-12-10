import { NURSERY_STATS } from "@/data/nursery-profile";

const ABOUT_STATS = NURSERY_STATS.slice(0, 4);

export function MisticoStorySection() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-md border border-nat-line bg-nat-surface-alt nat-burned-card aspect-[4/3]">
                    <img
                        src="/images/nursery/hero-nursery.jpg"
                        alt="Rows of wholesale trees growing at Mistico Farm in Paarl"
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
                <p className="nat-eyebrow">Mistico Farm, Paarl</p>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-nat-dark">
                    Over 80,000 mature trees growing in prime Winelands
                    conditions.
                </h2>
                <div className="space-y-4 text-base text-nat-muted leading-relaxed">
                    <p>
                        Prime Trees produces and supplies quality trees and
                        shrubs in large volumes of the same specimen and
                        consistency, from 100L up to 2000L, to landscape
                        architects, contractors, property developers, schools,
                        and municipalities at wholesale prices, as well as 2000L
                        mature trees directly to the public.
                    </p>
                    <p>
                        Visitors are welcome at the farm nursery to take a tour
                        of the facilities, tag matching specimens for upcoming
                        developments, or browse our extensive range of trees on
                        offer.
                    </p>
                </div>

                <dl className="grid grid-cols-2 gap-x-6 gap-y-5 pt-5 border-t border-nat-line">
                    {ABOUT_STATS.map((s) => (
                        <div key={s.label} className="flex items-center gap-3">
                            <img
                                src={s.iconSrc}
                                alt={s.iconAlt}
                                loading="lazy"
                                className="size-11 shrink-0 object-contain mix-blend-multiply brightness-105 contrast-110"
                            />
                            <div>
                                <dd className="font-serif-display text-xl leading-tight font-semibold text-nat-dark nat-tabular">
                                    {s.value}
                                </dd>
                                <dt className="mt-0.5 text-xs text-nat-muted">
                                    {s.label}
                                </dt>
                            </div>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    );
}
