import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import { type TreeCategoryItem } from "@/data/nursery-profile";
import { trees } from "@/routes";

interface CategoryCardProps {
    category: TreeCategoryItem;
}

export function CategoryCard({ category }: CategoryCardProps) {
    return (
        <Link
            href={`${trees.url()}?category=${category.slug}`}
            className="group flex flex-col bg-nat-surface border border-nat-line rounded-md overflow-hidden hover:border-nat-green transition-colors shadow-[0_2px_10px_rgba(20,37,28,0.04)]"
        >
            <div className="flex w-full aspect-5/4 items-center justify-center overflow-hidden">
                <img
                    src={category.image}
                    alt={category.alt}
                    loading="lazy"
                    className="h-full w-full object-cover "
                />
            </div>
            <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                    <h3 className="font-serif-display text-lg font-semibold text-nat-dark group-hover:text-nat-green transition-colors">
                        {category.name}
                    </h3>
                    <p className="mt-1 text-xs text-nat-muted">
                        {category.subtitle}
                    </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-nat-green">
                    <span>View gallery</span>
                    <ArrowRight
                        className="size-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                    />
                </span>
            </div>
        </Link>
    );
}
