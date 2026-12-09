export function DeliveryLogisticsCard() {
    return (
        <section className="rounded-md border border-nat-line bg-nat-surface-alt p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif-display text-xl font-semibold text-nat-dark">
                    Delivery &amp; fleet logistics
                </h2>
                <img
                    src="/images/nursery/pillar-watercolor-logistics.jpg"
                    alt="Watercolor illustration of a flatbed nursery delivery truck"
                    loading="lazy"
                    className="size-16 shrink-0 object-contain mix-blend-multiply"
                />
            </div>
            <dl className="space-y-3 text-sm">
                <div>
                    <dt className="font-semibold text-nat-dark">
                        Delivery regions
                    </dt>
                    <dd className="text-nat-muted">
                        Cape Town metro, Paarl, Stellenbosch, Franschhoek,
                        Winelands, wider Western Cape, and scheduled national
                        bulk freight.
                    </dd>
                </div>
                <div>
                    <dt className="font-semibold text-nat-dark">
                        Truck types &amp; offloading
                    </dt>
                    <dd className="text-nat-muted">
                        Flatbed wholesale trucks for 100L–500L batches and
                        crane-equipped transport for 1000L–2000L mature
                        specimen placement.
                    </dd>
                </div>
                <div>
                    <dt className="font-semibold text-nat-dark">Lead times</dt>
                    <dd className="text-nat-muted">
                        Standard Western Cape orders dispatch within 3–5
                        business days once stock is tagged and prepared.
                    </dd>
                </div>
            </dl>
        </section>
    );
}
