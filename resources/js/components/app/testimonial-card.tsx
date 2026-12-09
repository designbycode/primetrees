import { WatercolorInsetFrame } from "@/components/app/watercolor-inset-frame";
import { type NurseryTestimonial } from "@/data/nursery-profile";

interface TestimonialCardProps {
    testimonial: NurseryTestimonial;
    variant?: "dark" | "light";
    usePreviewQuote?: boolean;
}

export function TestimonialCard({
    testimonial,
    variant = "light",
    usePreviewQuote = false,
}: TestimonialCardProps) {
    const quoteText =
        usePreviewQuote && testimonial.previewQuote
            ? testimonial.previewQuote
            : testimonial.quote;

    if (variant === "dark") {
        return (
            <WatercolorInsetFrame
                as="figure"
                variant="dark"
                sprigSize="sm"
                className="h-full"
                innerClassName="h-full p-6"
            >
                <div className="flex h-full flex-col justify-between">
                    <blockquote className="text-base text-nat-on-dark/90 leading-relaxed">
                        &ldquo;{quoteText}&rdquo;
                    </blockquote>
                    <figcaption className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3.5">
                        {testimonial.avatar && (
                            <img
                                src={testimonial.avatar}
                                alt={testimonial.company}
                                loading="lazy"
                                className="size-11 rounded-full object-cover border border-white/20 shrink-0"
                            />
                        )}
                        <div>
                            <div className="text-sm font-semibold text-nat-on-dark">
                                {testimonial.company}
                            </div>
                            <div className="text-xs text-nat-on-dark-muted">
                                {testimonial.author}
                            </div>
                        </div>
                    </figcaption>
                </div>
            </WatercolorInsetFrame>
        );
    }

    return (
        <WatercolorInsetFrame
            as="figure"
            variant="light"
            sprigSize="sm"
            className="h-full"
            innerClassName="h-full p-6 sm:p-8"
        >
            <div className="flex h-full flex-col justify-between">
                <blockquote className="text-base text-nat-ink leading-relaxed">
                    &ldquo;{quoteText}&rdquo;
                </blockquote>
                <figcaption className="mt-6 pt-5 border-t border-nat-line flex items-center gap-4">
                    {testimonial.avatar && (
                        <img
                            src={testimonial.avatar}
                            alt={testimonial.company}
                            loading="lazy"
                            className="size-12 rounded-full object-cover border border-nat-line shrink-0"
                        />
                    )}
                    <div>
                        <div className="font-serif-display text-base font-semibold text-nat-dark">
                            {testimonial.company}
                        </div>
                        <div className="text-xs font-medium text-nat-muted">
                            {testimonial.author}
                        </div>
                    </div>
                </figcaption>
            </div>
        </WatercolorInsetFrame>
    );
}
