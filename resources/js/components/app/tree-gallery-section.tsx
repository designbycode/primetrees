import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { FreeMode, Thumbs } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { type TreeImageUrls } from "@/lib/tree-stock";

interface TreeGallerySectionProps {
    images: TreeImageUrls[];
    commonName: string;
    botanicalName: string;
    activeImageIndex: number;
    onActiveImageChange: (index: number) => void;
    onOpenLightbox: () => void;
}

export function TreeGallerySection({
    images,
    commonName,
    botanicalName,
    activeImageIndex,
    onActiveImageChange,
    onOpenLightbox,
}: TreeGallerySectionProps) {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
    const [mainSwiper, setMainSwiper] = useState<SwiperType | null>(null);

    return (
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
                    onSlideChange={(s) => onActiveImageChange(s.activeIndex)}
                    className="h-full w-full"
                >
                    {images.map((img, idx) => (
                        <SwiperSlide key={idx}>
                            <img
                                src={img.large || img.original}
                                alt={`${commonName} (${botanicalName}) specimen ${idx + 1}`}
                                className="h-full w-full object-cover"
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>

                <button
                    type="button"
                    onClick={onOpenLightbox}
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
                                onClick={() => mainSwiper?.slideTo(idx)}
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
    );
}
