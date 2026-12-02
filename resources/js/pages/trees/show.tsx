import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import {
    ArrowLeft,
    ChevronLeft,
    ChevronRight,
    Maximize2,
    Plus,
    X,
} from "lucide-react";
import { toast } from "sonner";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/thumbs";

import Wrapper from "@/components/app/wrapper";
import { StockStatusBadge } from "@/components/app/stock-status-badge";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import { trees } from "@/routes";

interface TreeStock {
    id: number;
    container_size: string;
    quantity: number;
    price: string | null;
    is_available: boolean;
}

interface Species {
    id: number;
    name: string;
    common_name?: string;
}

interface TreeCategory {
    id: number;
    name: string;
    slug: string;
    description: string | null;
}

interface Tree {
    id: number;
    common_name: string;
    botanical_name: string;
    slug: string;
    short_description: string | null;
    description: string | null;
    mature_height: string | null;
    mature_width: string | null;
    growth_rate: string | null;
    water_requirement: string | null;
    frost_tolerance: string | null;
    drought_tolerance: string | null;
    flower_colour: string | null;
    flowering_season: string | null;
    is_evergreen: boolean;
    is_indigenous: boolean;
    is_featured: boolean;
    image_urls: Array<{
        original: string;
        thumb: string;
        card: string;
        large: string;
    }>;
    stock: TreeStock[];
    species?: Species;
    category?: TreeCategory;
}

interface TreeShowProps {
    tree: Tree;
}

export default function TreeShowPage({ tree }: TreeShowProps) {
    const { addItem, openQuoteDrawer } = useQuoteBasket();

    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [mainSwiper, setMainSwiper] = useState<SwiperType | null>(null);
    const [lightboxSwiper, setLightboxSwiper] = useState<SwiperType | null>(null);

    useEffect(() => {
        if (!isLightboxOpen) {
            return;
        }
        document.body.style.overflow = "hidden";
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsLightboxOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isLightboxOpen]);

    const images =
        tree.image_urls && tree.image_urls.length > 0
            ? tree.image_urls
            : [
                  {
                      original: "/images/tree-placeholder.jpg",
                      large: "/images/tree-placeholder.jpg",
                      thumb: "/images/tree-placeholder.jpg",
                      card: "/images/tree-placeholder.jpg",
                  },
              ];

    const availableSizes = (tree.stock || []).filter((s) => s.is_available);
    const initialSize =
        availableSizes.length > 0
            ? availableSizes[0].container_size
            : tree.stock?.length > 0
              ? tree.stock[0].container_size
              : "100L";

    const [enquirySize, setEnquirySize] = useState(initialSize);
    const [enquiryQuantity, setEnquiryQuantity] = useState(1);
    const [enquiryName, setEnquiryName] = useState("");
    const [enquiryEmail, setEnquiryEmail] = useState("");
    const [enquiryCompany, setEnquiryCompany] = useState("");
    const [enquiryMessage, setEnquiryMessage] = useState(
        `Hello, I would like to request availability and wholesale pricing for ${tree.common_name} (${tree.botanical_name}).`,
    );
    const [isSubmitting, setIsSubmitting] = useState(false);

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

    const handleEnquirySubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!enquiryName.trim() || !enquiryEmail.trim()) {
            toast.error("Please fill in your name and email address.");
            return;
        }
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            toast.success(
                `Quote request for ${tree.common_name} sent. Our Paarl sales team will respond within 1 business day.`,
            );
            setEnquiryName("");
            setEnquiryEmail("");
            setEnquiryCompany("");
            setEnquiryQuantity(1);
        }, 700);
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
        <Wrapper className="py-10 md:py-14">
            {/* Breadcrumb */}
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
                {/* Left Column: Gallery */}
                <div className="lg:col-span-6 space-y-3">
                    <div className="relative overflow-hidden rounded-md border border-nat-line bg-nat-surface-alt aspect-[4/3]">
                        <Swiper
                            spaceBetween={0}
                            thumbs={{
                                swiper:
                                    thumbsSwiper && !thumbsSwiper.destroyed
                                        ? thumbsSwiper
                                        : null,
                            }}
                            modules={[FreeMode, Thumbs]}
                            onSwiper={setMainSwiper}
                            onSlideChange={(s) =>
                                setActiveImageIndex(s.activeIndex)
                            }
                            className="h-full w-full"
                        >
                            {images.map((img, idx) => (
                                <SwiperSlide key={idx}>
                                    <img
                                        src={img.large || img.original}
                                        alt={`${tree.common_name} (${tree.botanical_name}) specimen ${idx + 1}`}
                                        className="h-full w-full object-cover"
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <button
                            type="button"
                            onClick={() => setIsLightboxOpen(true)}
                            aria-label="Open full-screen image"
                            className="absolute bottom-3 right-3 z-10 flex size-10 items-center justify-center rounded-sm bg-nat-dark/80 text-nat-on-dark hover:bg-nat-dark"
                        >
                            <Maximize2 className="size-4" />
                        </button>
                    </div>

                    {images.length > 1 && (
                        <Swiper
                            onSwiper={setThumbsSwiper}
                            spaceBetween={10}
                            slidesPerView={4}
                            freeMode
                            watchSlidesProgress
                            modules={[FreeMode, Thumbs]}
                            className="w-full"
                        >
                            {images.map((img, idx) => (
                                <SwiperSlide key={idx}>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            mainSwiper?.slideTo(idx)
                                        }
                                        className={`block w-full aspect-[4/3] overflow-hidden rounded-sm border-2 transition-colors ${
                                            activeImageIndex === idx
                                                ? "border-nat-green"
                                                : "border-transparent opacity-70 hover:opacity-100"
                                        }`}
                                    >
                                        <img
                                            src={img.thumb || img.card}
                                            alt=""
                                            className="h-full w-full object-cover"
                                        />
                                    </button>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    )}
                </div>

                {/* Right Column: Botanical Info & Stock Table */}
                <div className="lg:col-span-6 space-y-8">
                    <div>
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                            {tree.category && (
                                <span className="nat-eyebrow">
                                    {tree.category.name}
                                </span>
                            )}
                            <span className="inline-flex items-center rounded-sm bg-nat-green-soft px-2.5 py-0.5 text-xs font-medium text-nat-green-deep">
                                {tree.is_evergreen ? "Evergreen" : "Deciduous"}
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

                    {/* Container Stock Table */}
                    <section aria-labelledby="stock-heading">
                        <div className="flex items-center justify-between mb-3">
                            <h2
                                id="stock-heading"
                                className="font-serif-display text-xl font-semibold text-nat-dark"
                            >
                                Container sizes &amp; stock
                            </h2>
                            <button
                                type="button"
                                onClick={openQuoteDrawer}
                                className="text-xs font-semibold text-nat-green hover:underline"
                            >
                                View quote basket
                            </button>
                        </div>

                        {tree.stock && tree.stock.length > 0 ? (
                            <div className="rounded-md border border-nat-line bg-nat-surface overflow-hidden">
                                <table className="cat-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">Container</th>
                                            <th scope="col">Qty</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Wholesale</th>
                                            <th scope="col" className="text-right">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {tree.stock.map((s) => (
                                            <tr key={s.id}>
                                                <td className="font-semibold text-nat-dark">
                                                    {s.container_size}
                                                </td>
                                                <td>
                                                    {s.quantity.toLocaleString()}
                                                </td>
                                                <td>
                                                    <StockStatusBadge
                                                        isAvailable={
                                                            s.is_available
                                                        }
                                                        quantity={s.quantity}
                                                    />
                                                </td>
                                                <td>
                                                    {s.price
                                                        ? `R ${s.price}`
                                                        : "POA"}
                                                </td>
                                                <td className="text-right">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleAddToBasket(
                                                                s.container_size,
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-1 rounded-sm border border-nat-green px-2.5 py-1.5 text-xs font-semibold text-nat-green hover:bg-nat-green hover:text-nat-on-dark transition-colors"
                                                    >
                                                        <Plus
                                                            className="size-3.5"
                                                            aria-hidden="true"
                                                        />
                                                        <span>Add</span>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="rounded-md border border-nat-line bg-nat-surface p-4 text-sm text-nat-muted">
                                Stock sizes are available on request. Contact our
                                sales team below.
                            </div>
                        )}
                    </section>

                    {/* Botanical Specifications */}
                    {specs.length > 0 && (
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
                    )}

                    {/* Direct Quote Form */}
                    <section
                        aria-labelledby="direct-quote-heading"
                        className="rounded-md border border-nat-line bg-nat-surface p-6"
                    >
                        <h2
                            id="direct-quote-heading"
                            className="font-serif-display text-xl font-semibold text-nat-dark mb-4"
                        >
                            Enquire about {tree.common_name}
                        </h2>
                        <form onSubmit={handleEnquirySubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label
                                        htmlFor="tree-enq-size"
                                        className="block text-sm font-medium text-nat-ink mb-1"
                                    >
                                        Container Size
                                    </label>
                                    <input
                                        id="tree-enq-size"
                                        type="text"
                                        value={enquirySize}
                                        onChange={(e) =>
                                            setEnquirySize(e.target.value)
                                        }
                                        className="w-full h-11 rounded-sm border border-nat-line px-3 text-base"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="tree-enq-qty"
                                        className="block text-sm font-medium text-nat-ink mb-1"
                                    >
                                        Quantity
                                    </label>
                                    <input
                                        id="tree-enq-qty"
                                        type="number"
                                        min={1}
                                        value={enquiryQuantity}
                                        onChange={(e) =>
                                            setEnquiryQuantity(
                                                Math.max(
                                                    1,
                                                    parseInt(
                                                        e.target.value,
                                                        10,
                                                    ) || 1,
                                                ),
                                            )
                                        }
                                        className="w-full h-11 rounded-sm border border-nat-line px-3 text-base nat-tabular"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="tree-enq-name"
                                        className="block text-sm font-medium text-nat-ink mb-1"
                                    >
                                        Your Name *
                                    </label>
                                    <input
                                        id="tree-enq-name"
                                        type="text"
                                        required
                                        value={enquiryName}
                                        onChange={(e) =>
                                            setEnquiryName(e.target.value)
                                        }
                                        className="w-full h-11 rounded-sm border border-nat-line px-3 text-base"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="tree-enq-email"
                                        className="block text-sm font-medium text-nat-ink mb-1"
                                    >
                                        Email *
                                    </label>
                                    <input
                                        id="tree-enq-email"
                                        type="email"
                                        required
                                        value={enquiryEmail}
                                        onChange={(e) =>
                                            setEnquiryEmail(e.target.value)
                                        }
                                        className="w-full h-11 rounded-sm border border-nat-line px-3 text-base"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="tree-enq-company"
                                    className="block text-sm font-medium text-nat-ink mb-1"
                                >
                                    Company / Practice
                                </label>
                                <input
                                    id="tree-enq-company"
                                    type="text"
                                    value={enquiryCompany}
                                    onChange={(e) =>
                                        setEnquiryCompany(e.target.value)
                                    }
                                    className="w-full h-11 rounded-sm border border-nat-line px-3 text-base"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="tree-enq-msg"
                                    className="block text-sm font-medium text-nat-ink mb-1"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="tree-enq-msg"
                                    rows={3}
                                    value={enquiryMessage}
                                    onChange={(e) =>
                                        setEnquiryMessage(e.target.value)
                                    }
                                    className="w-full rounded-sm border border-nat-line p-3 text-base"
                                />
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                                <span className="text-xs text-nat-muted">
                                    Response within 1 business day · 021 300 5883
                                </span>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="nat-btn nat-btn--primary"
                                >
                                    {isSubmitting
                                        ? "Sending..."
                                        : "Send enquiry"}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>

            {/* Lightbox Modal */}
            {isLightboxOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-nat-dark/95 p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Full screen image gallery"
                >
                    <button
                        type="button"
                        onClick={() => setIsLightboxOpen(false)}
                        aria-label="Close lightbox"
                        className="absolute top-4 right-4 z-20 flex size-11 items-center justify-center rounded-sm bg-white/10 text-white hover:bg-white/20"
                    >
                        <X className="size-6" />
                    </button>

                    <div className="w-full max-w-4xl relative">
                        <Swiper
                            initialSlide={activeImageIndex}
                            onSwiper={setLightboxSwiper}
                            spaceBetween={20}
                            className="w-full"
                        >
                            {images.map((img, idx) => (
                                <SwiperSlide key={idx}>
                                    <img
                                        src={img.original || img.large}
                                        alt={`${tree.common_name} full view ${idx + 1}`}
                                        className="mx-auto max-h-[80vh] w-auto object-contain rounded-sm"
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {images.length > 1 && (
                            <div className="mt-4 flex justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => lightboxSwiper?.slidePrev()}
                                    aria-label="Previous image"
                                    className="flex size-10 items-center justify-center rounded-sm bg-white/10 text-white hover:bg-white/20"
                                >
                                    <ChevronLeft className="size-5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => lightboxSwiper?.slideNext()}
                                    aria-label="Next image"
                                    className="flex size-10 items-center justify-center rounded-sm bg-white/10 text-white hover:bg-white/20"
                                >
                                    <ChevronRight className="size-5" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </Wrapper>
    );
}
