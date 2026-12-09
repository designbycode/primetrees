export interface NurseryStat {
    value: string;
    label: string;
    iconSrc: string;
    iconAlt: string;
}

export const NURSERY_CONTACT = {
    farmName: "Mistico Equestrian Centre",
    street: "R312, Suid-Agter-Paarl Rd",
    cityPostal: "Paarl, 7630, Western Cape",
    fullAddress:
        "Mistico Equestrian Centre, R312, Suid-Agter-Paarl Rd, Paarl, 7630",
    phoneDisplay: "021 300 5883",
    phoneHref: "tel:0213005883",
    email: "bruce@primetrees.co.za",
    emailHref: "mailto:bruce@primetrees.co.za",
    weekdayHours: "Monday to Friday: 08:00 – 17:00",
    weekendHours: "Saturday & Sunday: Closed",
} as const;

export const BUYER_ROLES = [
    "Landscape Architect",
    "Landscape Contractor",
    "Property Developer",
    "Municipality",
    "School / Institution",
    "General Public (2000L Mature)",
] as const;

export const SECTORS_SUPPLIED = [
    "Landscape Architects",
    "Landscape Contractors",
    "Property Developers",
    "Municipalities",
    "Schools & Campuses",
    "Private Estates (2000L Mature)",
] as const;

export interface TreeCategoryItem {
    name: string;
    slug: string;
    subtitle: string;
    image: string;
    alt: string;
}

export interface NurseryTestimonial {
    id?: number;
    company: string;
    author: string;
    avatar?: string | null;
    quote: string;
    previewQuote?: string | null;
    featured?: boolean;
}

export const NURSERY_STATS: NurseryStat[] = [
    {
        value: "2014",
        label: "Established in Paarl",
        iconSrc: "/images/nursery/stat-watercolor-established.jpg",
        iconAlt: "Watercolor illustration of Paarl Mountain and a mature tree",
    },
    {
        value: "20+ ha",
        label: "Mistico Farm nursery",
        iconSrc: "/images/nursery/stat-watercolor-nursery.jpg",
        iconAlt: "Watercolor illustration of rolling nursery tree rows",
    },
    {
        value: "80,000+",
        label: "Mature trees in stock",
        iconSrc: "/images/nursery/stat-watercolor-stock.jpg",
        iconAlt: "Watercolor illustration of three mature canopy trees",
    },
    {
        value: "100L-2000L",
        label: "Container sizes",
        iconSrc: "/images/nursery/botanical-watercolor-sapling.jpg",
        iconAlt:
            "Watercolor illustration of a specimen tree in a nursery container",
    },
    {
        value: "25+ yrs",
        label: "Horticultural expertise",
        iconSrc: "/images/nursery/pillar-watercolor-uniformity.jpg",
        iconAlt: "Watercolor illustration of a botanical heritage wreath seal",
    },
];

export const TREE_CATEGORIES: TreeCategoryItem[] = [
    {
        name: "Evergreen Trees",
        slug: "evergreen",
        subtitle: "Year-round foliage & screening",
        image: "/images/nursery/cat-watercolor-evergreen.jpg",
        alt: "Watercolor botanical illustration of an Outeniqua Yellowwood (Afrocarpus falcatus) evergreen tree",
    },
    {
        name: "Deciduous Trees",
        slug: "deciduous",
        subtitle: "Seasonal canopy & autumn colour",
        image: "/images/nursery/cat-watercolor-deciduous.jpg",
        alt: "Watercolor botanical illustration of a Common Coral Tree (Erythrina lysistemon) deciduous tree",
    },
    {
        name: "Indigenous Trees",
        slug: "indigenous",
        subtitle: "Water-wise South African natives",
        image: "/images/nursery/cat-watercolor-indigenous.jpg",
        alt: "Watercolor botanical illustration of an indigenous South African Wild Olive tree",
    },
    {
        name: "Exotic Trees",
        slug: "exotic",
        subtitle: "Architectural & specimen varieties",
        image: "/images/nursery/cat-watercolor-exotic.jpg",
        alt: "Watercolor botanical illustration of a Silk Floss (Chorisia speciosa) exotic specimen tree",
    },
    {
        name: "Flowering Trees",
        slug: "flowering",
        subtitle: "Spring blossom & feature accents",
        image: "/images/nursery/cat-watercolor-flowering.jpg",
        alt: "Watercolor botanical illustration of a spring flowering ornamental specimen tree",
    },
];
