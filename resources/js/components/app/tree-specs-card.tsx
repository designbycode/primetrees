export interface TreeSpecItem {
    label: string;
    value: string | null | undefined;
}

interface TreeSpecsCardProps {
    specs: TreeSpecItem[];
}

export function TreeSpecsCard({ specs }: TreeSpecsCardProps) {
    if (specs.length === 0) {
        return null;
    }

    return (
        <section aria-labelledby="specs-heading">
            <h2
                id="specs-heading"
                className="font-serif-display text-xl font-semibold text-nat-dark mb-3"
            >
                Botanical specifications
            </h2>
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 rounded-md border border-nat-line bg-nat-surface p-5">
                {specs.map((spec) => (
                    <div key={spec.label}>
                        <dt className="text-xs uppercase tracking-wider text-nat-muted">
                            {spec.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-nat-ink nat-tabular">
                            {spec.value}
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
