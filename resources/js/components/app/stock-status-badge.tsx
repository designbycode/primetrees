import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";

interface StockStatusBadgeProps {
    isAvailable: boolean;
    quantity: number;
    showQuantity?: boolean;
}

export function StockStatusBadge({
    isAvailable,
    quantity,
    showQuantity = false,
}: StockStatusBadgeProps) {
    if (!isAvailable || quantity <= 0) {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-nat-out/10 px-2.5 py-1 text-xs font-medium text-nat-out">
                <XCircle className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Sold out</span>
            </span>
        );
    }

    if (quantity <= 150) {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-nat-low/12 px-2.5 py-1 text-xs font-medium text-nat-low-text">
                <AlertTriangle className="size-3.5 shrink-0" aria-hidden="true" />
                <span>
                    Limited{showQuantity ? ` (${quantity})` : ""}
                </span>
            </span>
        );
    }

    return (
        <span className="inline-flex items-center gap-1.5 rounded-sm bg-nat-green-soft px-2.5 py-1 text-xs font-medium text-nat-green-deep">
            <CheckCircle2 className="size-3.5 shrink-0 text-nat-in-stock" aria-hidden="true" />
            <span>
                In stock{showQuantity ? ` (${quantity})` : ""}
            </span>
        </span>
    );
}
