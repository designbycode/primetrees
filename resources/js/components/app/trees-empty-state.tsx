interface TreesEmptyStateProps {
    onReset: () => void;
}

export function TreesEmptyState({ onReset }: TreesEmptyStateProps) {
    return (
        <div className="rounded-md border border-nat-line bg-nat-surface p-12 text-center">
            <img
                src="/images/nursery/botanical-watercolor-sapling.jpg"
                alt="Watercolor illustration of a young specimen sapling"
                loading="lazy"
                className="mx-auto mb-4 size-24 object-contain mix-blend-multiply"
            />
            <h2 className="font-serif-display text-2xl font-semibold text-nat-dark">
                No matching trees found
            </h2>
            <p className="mt-2 text-sm text-nat-muted">
                Try clearing your search or switching category filters.
            </p>
            <button
                type="button"
                onClick={onReset}
                className="nat-btn nat-btn--secondary mt-6"
            >
                Reset filters
            </button>
        </div>
    );
}
