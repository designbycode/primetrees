import { TestimonialCard } from "@/components/app/testimonial-card";
import { type NurseryTestimonial } from "@/data/nursery-profile";

interface TestimonialsGridSectionProps {
    testimonials?: NurseryTestimonial[];
}

export function TestimonialsGridSection({
    testimonials = [],
}: TestimonialsGridSectionProps) {
    if (testimonials.length === 0) {
        return (
            <p className="rounded-md border border-nat-line bg-nat-surface p-8 text-center text-sm text-nat-muted">
                Client testimonials will appear here soon.
            </p>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial) => (
                <TestimonialCard
                    key={testimonial.id ?? testimonial.company}
                    testimonial={testimonial}
                    variant="light"
                />
            ))}
        </div>
    );
}
