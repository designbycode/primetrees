export interface Species {
    id: number;
    name: string;
    slug?: string;
    common_name?: string;
}

export interface TreeImageUrls {
    original: string;
    thumb: string;
    card: string;
    large: string;
}

export interface TreeStock {
    id: number;
    container_size: string;
    quantity: number;
    price: string | null;
    is_available: boolean;
    tree?: {
        id: number;
        common_name: string;
        botanical_name: string;
        slug: string;
        is_evergreen?: boolean;
        is_indigenous?: boolean;
        species?: Species;
    };
}

export interface Tree {
    id: number;
    common_name: string;
    botanical_name: string;
    slug: string;
    short_description: string | null;
    description: string | null;
    fun_fact?: string | null;
    mature_height: string | null;
    mature_width: string | null;
    growth_rate: string | null;
    water_requirement?: string | null;
    frost_tolerance?: string | null;
    drought_tolerance?: string | null;
    flower_colour?: string | null;
    flowering_season?: string | null;
    is_evergreen: boolean;
    is_indigenous: boolean;
    is_featured: boolean;
    image_urls: TreeImageUrls[];
    stock: TreeStock[];
    species?: Species;
    categories?: Array<{
        id: number;
        name: string;
        slug: string;
        description: string | null;
    }>;
}

export interface TreeCategory {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    trees: Tree[];
}

export type StockStatusKind = "sold-out" | "limited" | "in-stock";

export const LOW_STOCK_THRESHOLD = 150;
export const TREE_PLACEHOLDER_IMAGE = "/images/tree-placeholder.jpg";

export function classifyStock(
    isAvailable: boolean,
    quantity: number,
): StockStatusKind {
    if (!isAvailable || quantity <= 0) {
        return "sold-out";
    }
    if (quantity <= LOW_STOCK_THRESHOLD) {
        return "limited";
    }
    return "in-stock";
}

export function getStockStatusLabel(
    isAvailable: boolean,
    quantity: number,
    includeQuantity = false,
): string {
    const status = classifyStock(isAvailable, quantity);
    if (status === "sold-out") {
        return "Sold out";
    }
    if (status === "limited") {
        return includeQuantity ? `Limited (${quantity})` : "Limited";
    }
    return includeQuantity ? `In stock (${quantity})` : "In stock";
}

export function formatTreePrice(price: string | null): string {
    return price ? `R ${price}` : "POA";
}

export function matchesTreeSearch(
    query: string,
    fields: {
        commonName?: string | null;
        botanicalName?: string | null;
        speciesName?: string | null;
    },
): boolean {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
        return true;
    }

    return (
        (fields.commonName ?? "").toLowerCase().includes(normalized) ||
        (fields.botanicalName ?? "").toLowerCase().includes(normalized) ||
        (fields.speciesName ?? "").toLowerCase().includes(normalized)
    );
}
