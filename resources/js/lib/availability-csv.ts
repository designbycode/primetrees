import {
    formatTreePrice,
    getStockStatusLabel,
    type TreeStock,
} from "@/lib/tree-stock";

export interface AvailabilityStockRow extends TreeStock {
    tree_id: number;
    updated_at?: string;
    tree: NonNullable<TreeStock["tree"]>;
}

export function buildAvailabilityCsv(stocks: AvailabilityStockRow[]): string {
    const headers = [
        "Common Name",
        "Botanical Name",
        "Species",
        "Container Size",
        "Quantity Available",
        "Status",
        "Wholesale Price (ZAR)",
    ];

    const rows = stocks.map((s) => {
        const status = getStockStatusLabel(s.is_available, s.quantity);
        return [
            `"${(s.tree?.common_name || "").replace(/"/g, '""')}"`,
            `"${(s.tree?.botanical_name || "").replace(/"/g, '""')}"`,
            `"${(s.tree?.species?.name || "").replace(/"/g, '""')}"`,
            `"${s.container_size}"`,
            s.quantity,
            status,
            formatTreePrice(s.price),
        ].join(",");
    });

    return [headers.join(","), ...rows].join("\n");
}

export function downloadAvailabilityCsv(stocks: AvailabilityStockRow[]): void {
    const csv = buildAvailabilityCsv(stocks);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "primetrees-availability-list.csv";
    link.click();
    URL.revokeObjectURL(url);
}
