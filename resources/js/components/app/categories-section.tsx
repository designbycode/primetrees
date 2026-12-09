import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import { CategoryCard } from "@/components/app/category-card";
import { FixedBotanicalBg } from "@/components/app/fixed-botanical-bg";
import Wrapper from "@/components/app/wrapper";
import { type TreeCategoryItem } from "@/data/nursery-profile";
import { trees } from "@/routes";

interface CategoriesSectionProps {
    categories?: TreeCategoryItem[];
}

export function CategoriesSection({
    categories = [],
}: CategoriesSectionProps) {
    if (categories.length === 0) {
        return null;
    }

    return (
        <section className="relative overflow-hidden bg-nat-bg py-16 md:py-24">
            <FixedBotanicalBg variant="light" />
            <Wrapper className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="max-w-2xl">
                        <p className="nat-eyebrow mb-2.5">Tree Collections</p>
                        <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-nat-dark">
                            View our trees by category
                        </h2>
                        <p className="mt-3 text-base text-nat-muted leading-relaxed">
                            Browse our wholesale range from 100L container stock
                            to mature 2000L specimen trees.
                        </p>
                    </div>

                    <Link
                        href={trees.url()}
                        className="nat-btn nat-btn--secondary shrink-0"
                    >
                        <span>View full directory</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                    {categories.map((category) => (
                        <CategoryCard
                            key={category.slug}
                            category={category}
                        />
                    ))}
                </div>
            </Wrapper>
        </section>
    );
}
