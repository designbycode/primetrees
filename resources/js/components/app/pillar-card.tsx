export interface WholesalePillar {
    iconSrc: string;
    iconAlt: string;
    eyebrow: string;
    title: string;
    body: string;
}

interface PillarCardProps {
    pillar: WholesalePillar;
}

export function PillarCard({ pillar }: PillarCardProps) {
    return (
        <article className="flex flex-col border-t-2 border-nat-green pt-6">
            <div className="mb-4 flex items-center justify-between gap-4">
                <span className="nat-eyebrow">{pillar.eyebrow}</span>
                <img
                    src={pillar.iconSrc}
                    alt={pillar.iconAlt}
                    loading="lazy"
                    className="size-24 shrink-0 object-contain mix-blend-multiply"
                />
            </div>
            <h3 className="font-serif-display text-2xl font-semibold leading-[1.18] tracking-[-0.02em] text-balance text-nat-dark">
                {pillar.title}
            </h3>
            <p className="mt-3 text-base leading-[1.65] text-pretty text-nat-muted">
                {pillar.body}
            </p>
        </article>
    );
}
