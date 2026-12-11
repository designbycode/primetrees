import { useState } from "react";
import { Link } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/thumbs";

import { FixedBotanicalBg } from "@/components/app/fixed-botanical-bg";
import { TreeDirectEnquiryCard } from "@/components/app/tree-direct-enquiry-card";
import { TreeGallerySection } from "@/components/app/tree-gallery-section";
import { TreeLightboxModal } from "@/components/app/tree-lightbox-modal";
import { TreeSpecsCard } from "@/components/app/tree-specs-card";
import { TreeStockTableCard } from "@/components/app/tree-stock-table-card";
import Wrapper from "@/components/app/wrapper";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import { TREE_PLACEHOLDER_IMAGE, type Tree } from "@/lib/tree-stock";
import { trees } from "@/routes";

interface TreeShowProps {
    tree: Tree;
}

export default function TreeShowPage({ tree }: TreeShowProps) {
    const { addItem, openQuoteDrawer } = useQuoteBasket();
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    const images =
        tree.image_urls && tree.image_urls.length > 0
            ? tree.image_urls
            : [
                  {
                      original: TREE_PLACEHOLDER_IMAGE,
                      large: TREE_PLACEHOLDER_IMAGE,
                      thumb: TREE_PLACEHOLDER_IMAGE,
                      card: TREE_PLACEHOLDER_IMAGE,
                  },
              ];

    const availableSizes = (tree.stock || []).filter((s) => s.is_available);
    const initialSize =
        availableSizes.length > 0
            ? availableSizes[0].container_size
            : tree.stock?.length > 0
              ? tree.stock[0].container_size
              : "100L";

    const handleAddToBasket = (containerSize: string) => {
        addItem({
            treeId: tree.id,
            commonName: tree.common_name,
            botanicalName: tree.botanical_name,
            slug: tree.slug,
            containerSize,
            quantity: 1,
            imageUrl: images[0]?.thumb,
        });
    };

    const specs = [
        { label: "Mature Height", value: tree.mature_height },
        { label: "Mature Width", value: tree.mature_width },
        { label: "Growth Rate", value: tree.growth_rate },
        { label: "Water Requirement", value: tree.water_requirement },
        { label: "Frost Tolerance", value: tree.frost_tolerance },
        { label: "Drought Tolerance", value: tree.drought_tolerance },
        { label: "Flower Colour", value: tree.flower_colour },
        { label: "Flowering Season", value: tree.flowering_season },
    ].filter((s) => Boolean(s.value));

    return (
        <section className="relative overflow-hidden bg-nat-bg">
            <FixedBotanicalBg variant="light" />

            <Wrapper className="relative z-10 py-10 md:py-14">
                <nav aria-label="Breadcrumb" className="mb-8">
                    <Link
                        href={trees.url()}
                        className="inline-flex items-center gap-2 text-sm font-medium text-nat-green hover:underline"
                    >
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        <span>Back to Trees Directory</span>
                    </Link>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    <div className="lg:col-span-6 space-y-6">
                        <TreeGallerySection
                            images={images}
                            commonName={tree.common_name}
                            botanicalName={tree.botanical_name}
                            activeImageIndex={activeImageIndex}
                            onActiveImageChange={setActiveImageIndex}
                            onOpenLightbox={() => setIsLightboxOpen(true)}
                        />

                        {tree.fun_fact && (
                            <div className="rounded-md border border-nat-line bg-nat-surface nat-burned-card px-5 py-4 text-sm text-nat-ink">
                                <span className="font-semibold text-nat-green-deep">
                                    Fun fact:{" "}
                                </span>
                                <span className="text-nat-muted leading-relaxed">
                                    {tree.fun_fact}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-6 space-y-8">
                        <div>
                            <div className="flex flex-wrap items-center gap-2 mb-3">
                                {tree.categories?.map((cat) => (
                                    <span key={cat.id} className="nat-eyebrow">
                                        {cat.name}
                                    </span>
                                ))}
                                <span className="inline-flex items-center rounded-sm bg-nat-green-soft px-2.5 py-0.5 text-xs font-medium text-nat-green-deep">
                                    {tree.is_evergreen
                                        ? "Evergreen"
                                        : "Deciduous"}
                                </span>
                                {tree.is_indigenous && (
                                    <span className="inline-flex items-center rounded-sm bg-nat-surface-alt px-2.5 py-0.5 text-xs font-medium text-nat-ink">
                                        Indigenous
                                    </span>
                                )}
                            </div>

                            <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold tracking-tight text-nat-dark">
                                {tree.common_name}
                            </h1>
                            <p className="mt-1.5 text-lg italic text-nat-muted">
                                {tree.botanical_name}
                            </p>

                            {(tree.description || tree.short_description) && (
                                <p className="mt-4 text-base text-nat-muted leading-relaxed">
                                    {tree.description || tree.short_description}
                                </p>
                            )}
                        </div>

                        <TreeStockTableCard
                            stock={tree.stock || []}
                            onAddToBasket={handleAddToBasket}
                            onOpenQuoteDrawer={openQuoteDrawer}
                        />

                        <TreeSpecsCard specs={specs} />

                        <TreeDirectEnquiryCard
                            commonName={tree.common_name}
                            botanicalName={tree.botanical_name}
                            initialSize={initialSize}
                        />
                    </div>
                </div>

                <TreeLightboxModal
                    isOpen={isLightboxOpen}
                    images={images}
                    commonName={tree.common_name}
                    initialSlide={activeImageIndex}
                    onClose={() => setIsLightboxOpen(false)}
                />
            </Wrapper>
        </section>
    );
}
