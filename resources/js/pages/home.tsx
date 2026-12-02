import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/app/hero";
import Wrapper from "@/components/app/wrapper";
import {
    about,
    availabilityList,
    testimonials,
    trees,
} from "@/routes";

const STATS = [
    { value: "2014", label: "Established in Paarl" },
    { value: "20+ ha", label: "Mistico Farm nursery" },
    { value: "80,000+", label: "Mature trees in stock" },
    { value: "100L–2000L", label: "Container sizes" },
    { value: "25+ yrs", label: "Horticultural expertise" },
];

const CATEGORIES = [
    {
        name: "Evergreen Trees",
        slug: "evergreen",
        subtitle: "Year-round foliage & screening",
        image: "/images/nursery/cat-evergreen.jpg",
        alt: "Outeniqua Yellowwood (Afrocarpus falcatus) 2000L evergreen tree at Prime Trees",
    },
    {
        name: "Deciduous Trees",
        slug: "deciduous",
        subtitle: "Seasonal canopy & autumn colour",
        image: "/images/nursery/cat-deciduous.jpg",
        alt: "Common Coral Tree (Erythrina lysistemon) 500L deciduous tree at Prime Trees",
    },
    {
        name: "Indigenous Trees",
        slug: "indigenous",
        subtitle: "Water-wise South African natives",
        image: "/images/nursery/cat-indigenous.jpg",
        alt: "Indigenous South African trees grown in bulk at Prime Trees",
    },
    {
        name: "Exotic Trees",
        slug: "exotic",
        subtitle: "Architectural & specimen varieties",
        image: "/images/nursery/cat-exotic.jpg",
        alt: "Silk Floss Tree (Chorisia speciosa) 500L exotic specimen tree",
    },
    {
        name: "Flowering Trees",
        slug: "flowering",
        subtitle: "Spring blossom & feature accents",
        image: "/images/nursery/cat-flowering.jpg",
        alt: "Canada Plum (Prunus nigra) 250L flowering tree at Prime Trees",
    },
];

const FEATURED_TESTIMONIALS = [
    {
        company: "Alan Dawson Gardens",
        author: "Alan Dawson",
        avatar: "/images/nursery/testimonial-alan-dawson.jpg",
        quote: "In Prime Trees, we have found an incredible partner that delivers on all levels all the time. The trees we receive on-site are always of an incredible standard and quality.",
    },
    {
        company: "Paarman Landscapes",
        author: "Clayton Laue",
        avatar: "/images/nursery/testimonial-paarman.jpg",
        quote: "Nothing is too much trouble and service delivery is a key component of Bruce’s success. Large trees for reasonable pricing are always a given.",
    },
];

export default function Home() {
    return (
        <>
            <Hero />

            {/* Proof Stat Band */}
            <section className="border-b border-nat-line bg-nat-surface">
                <Wrapper className="py-10">
                    <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
                        {STATS.map((stat) => (
                            <div
                                key={stat.label}
                                className="border-l-2 border-nat-green/30 pl-4"
                            >
                                <dt className="text-xs font-medium uppercase tracking-[0.08em] text-nat-muted">
                                    {stat.label}
                                </dt>
                                <dd className="mt-1 font-serif-display text-2xl sm:text-3xl font-semibold text-nat-dark nat-tabular">
                                    {stat.value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </Wrapper>
            </section>

            {/* View Our Trees: 5 Categories */}
            <section className="bg-nat-bg py-16 md:py-24">
                <Wrapper>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                        <div className="max-w-2xl">
                            <p className="nat-eyebrow mb-2.5">
                                Tree Collections
                            </p>
                            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-nat-dark">
                                View our trees by category
                            </h2>
                            <p className="mt-3 text-base text-nat-muted leading-relaxed">
                                Browse our wholesale range from 100L container
                                stock to mature 2000L specimen trees.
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
                        {CATEGORIES.map((category) => (
                            <Link
                                key={category.slug}
                                href={`${trees.url()}?category=${category.slug}`}
                                className="group flex flex-col bg-nat-surface border border-nat-line rounded-md overflow-hidden hover:border-nat-green transition-colors shadow-[0_2px_10px_rgba(20,37,28,0.04)]"
                            >
                                <div className="aspect-[4/3] w-full overflow-hidden bg-nat-surface-alt">
                                    <img
                                        src={category.image}
                                        alt={category.alt}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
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
                        ))}
                    </div>
                </Wrapper>
            </section>

            {/* About Teaser */}
            <section className="bg-nat-surface-alt border-y border-nat-line py-16 md:py-20">
                <Wrapper className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-6">
                        <div className="overflow-hidden rounded-md border border-nat-line bg-nat-surface aspect-[4/3] shadow-[0_6px_24px_rgba(20,37,28,0.08)]">
                            <img
                                src="/images/nursery/hero-nursery.jpg"
                                alt="Prime Trees 20-hectare nursery at Mistico Farm in Paarl"
                                loading="lazy"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-6 space-y-4">
                        <p className="nat-eyebrow">About Prime Trees</p>
                        <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-nat-dark">
                            20 hectares of uniform wholesale stock at Mistico
                            Farm, Paarl.
                        </h2>
                        <p className="text-base text-nat-muted leading-relaxed">
                            Founded in 2014 by horticulturalist Bruce Stewart,
                            Prime Trees grows more than 80,000 mature shade,
                            ornamental, indigenous, and exotic trees with
                            end-to-end flatbed and crane delivery.
                        </p>
                        <div className="pt-2">
                            <Link
                                href={about.url()}
                                className="nat-btn nat-btn--primary"
                            >
                                <span>Read our story &amp; standards</span>
                                <ArrowRight className="size-4" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </Wrapper>
            </section>

            {/* Testimonials Preview */}
            <section className="bg-nat-dark text-nat-on-dark py-16 md:py-20">
                <Wrapper>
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
                            href={testimonials.url()}
                            className="nat-btn nat-btn--on-dark shrink-0"
                        >
                            <span>Read all testimonials</span>
                            <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {FEATURED_TESTIMONIALS.map((t) => (
                            <figure
                                key={t.company}
                                className="flex flex-col justify-between rounded-md border border-white/15 bg-white/[0.04] p-6"
                            >
                                <blockquote className="text-base text-nat-on-dark/90 leading-relaxed">
                                    &ldquo;{t.quote}&rdquo;
                                </blockquote>
                                <figcaption className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3.5">
                                    <img
                                        src={t.avatar}
                                        alt={t.company}
                                        loading="lazy"
                                        className="size-11 rounded-full object-cover border border-white/20 shrink-0"
                                    />
                                    <div>
                                        <div className="text-sm font-semibold text-nat-on-dark">
                                            {t.company}
                                        </div>
                                        <div className="text-xs text-nat-on-dark-muted">
                                            {t.author}
                                        </div>
                                    </div>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </Wrapper>
            </section>

            {/* Availability Callout */}
            <section className="bg-nat-surface border-t border-nat-line py-14 md:py-16">
                <Wrapper className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="max-w-2xl">
                        <p className="nat-eyebrow nat-eyebrow--accent mb-2">
                            Live Wholesale Stock
                        </p>
                        <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-nat-dark">
                            Need current container quantities and sizes?
                        </h2>
                        <p className="mt-2 text-sm sm:text-base text-nat-muted">
                            Search our live availability list by species,
                            container volume, and stock status, or download a
                            CSV copy for your tender schedule.
                        </p>
                    </div>

                    <Link
                        href={availabilityList.url()}
                        className="nat-btn nat-btn--primary shrink-0"
                    >
                        <span>Open Availability List</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                </Wrapper>
            </section>
        </>
    );
}
