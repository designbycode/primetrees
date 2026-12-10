import { Link } from "@inertiajs/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FixedBotanicalBg } from "@/components/app/fixed-botanical-bg";
import { TestimonialCard } from "@/components/app/testimonial-card";
import Wrapper from "@/components/app/wrapper";
import { type NurseryTestimonial } from "@/data/nursery-profile";
import { testimonials as testimonialsRoute } from "@/routes";

interface TestimonialsPreviewSectionProps {
    testimonials?: NurseryTestimonial[];
}

export function TestimonialsPreviewSection({
    testimonials = [],
}: TestimonialsPreviewSectionProps) {
    if (testimonials.length === 0) {
        return null;
    }

    const isCarousel = testimonials.length > 2;

    return (
        <section className="relative overflow-hidden bg-nat-dark text-nat-on-dark py-16 md:py-20">
            <FixedBotanicalBg variant="dark" />
            <Wrapper className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <p className="nat-eyebrow nat-eyebrow--on-dark mb-2">
                            Trade Proof
                        </p>
                        <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-nat-on-dark">
                            Trusted by Western Cape landscapers
                        </h2>
                    </div>
                    <Link
                        href={testimonialsRoute.url()}
                        className="nat-btn nat-btn--on-dark shrink-0"
                    >
                        <span>Read all testimonials</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                </div>

                {isCarousel ? (
                    <div>
                        <div className="relative">
                            <Swiper
                                modules={[Navigation, Pagination, Autoplay]}
                                spaceBetween={24}
                                slidesPerView={1}
                                loop
                                autoplay={{
                                    delay: 5000,
                                    disableOnInteraction: false,
                                }}
                                breakpoints={{
                                    640: {
                                        slidesPerView: 2,
                                    },
                                    1024: {
                                        slidesPerView: 3,
                                    },
                                }}
                                navigation={{
                                    prevEl: ".testimonials-prev",
                                    nextEl: ".testimonials-next",
                                    disabledClass:
                                        "opacity-40 pointer-events-none",
                                }}
                                pagination={{
                                    el: ".testimonials-pagination",
                                    clickable: true,
                                    bulletClass:
                                        "inline-block size-2.5 rounded-full bg-nat-on-dark/30 cursor-pointer transition-all duration-200 hover:bg-nat-on-dark/60",
                                    bulletActiveClass: "!bg-nat-accent !w-6",
                                }}
                            >
                                {testimonials.map((testimonial) => (
                                    <SwiperSlide
                                        key={
                                            testimonial.id ??
                                            testimonial.company
                                        }
                                        className="!h-auto flex items-stretch"
                                    >
                                        <TestimonialCard
                                            testimonial={testimonial}
                                            variant="light"
                                            usePreviewQuote
                                        />
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            <button
                                type="button"
                                className="testimonials-prev absolute top-1/2 left-0 md:-left-6 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-nat-dark/80 text-nat-on-dark ring-1 ring-nat-on-dark/20 hover:bg-nat-dark transition-colors"
                                aria-label="Previous testimonial"
                            >
                                <ArrowLeft
                                    className="size-4"
                                    aria-hidden="true"
                                />
                            </button>
                            <button
                                type="button"
                                className="testimonials-next absolute top-1/2 -right-4 md:-right-6 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-nat-dark/80 text-nat-on-dark ring-1 ring-nat-on-dark/20 hover:bg-nat-dark transition-colors"
                                aria-label="Next testimonial"
                            >
                                <ArrowRight
                                    className="size-4"
                                    aria-hidden="true"
                                />
                            </button>
                        </div>

                        <div className="testimonials-pagination mt-8 flex items-center justify-center gap-2" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {testimonials.map((testimonial) => (
                            <TestimonialCard
                                key={testimonial.id ?? testimonial.company}
                                testimonial={testimonial}
                                variant="light"
                                usePreviewQuote
                            />
                        ))}
                    </div>
                )}
            </Wrapper>
        </section>
    );
}
