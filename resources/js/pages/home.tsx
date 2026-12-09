import { AboutTeaserSection } from "@/components/app/about-teaser-section";
import { AvailabilityCalloutSection } from "@/components/app/availability-callout-section";
import { CategoriesSection } from "@/components/app/categories-section";
import Hero from "@/components/app/hero";
import { ProofStatBand } from "@/components/app/proof-stat-band";
import { TestimonialsPreviewSection } from "@/components/app/testimonials-preview-section";
import {
    type NurseryTestimonial,
    type TreeCategoryItem,
} from "@/data/nursery-profile";

interface HomeProps {
    categories?: TreeCategoryItem[];
    testimonials?: NurseryTestimonial[];
}

export default function Home({
    categories = [],
    testimonials = [],
}: HomeProps) {
    return (
        <>
            <Hero />
            <ProofStatBand />
            <CategoriesSection categories={categories} />
            <AboutTeaserSection />
            <TestimonialsPreviewSection testimonials={testimonials} />
            <AvailabilityCalloutSection />
        </>
    );
}
