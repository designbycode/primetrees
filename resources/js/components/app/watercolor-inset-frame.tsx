import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface WatercolorInsetFrameProps {
    children: ReactNode;
    as?: "div" | "figure" | "section";
    variant?: "light" | "dark";
    sprigSize?: "sm" | "md";
    className?: string;
    innerClassName?: string;
}

function CornerWatercolorSprig({
    className,
    accentClassName,
}: {
    className?: string;
    accentClassName?: string;
}) {
    return (
        <svg
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            <path
                d="M6 56C10 38 22 20 52 8"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                className="opacity-45"
            />
            <path
                d="M15 36C10 29 11 22 18 20C21 26 20 32 15 36Z"
                fill="currentColor"
                className="opacity-20"
            />
            <path
                d="M27 24C24 16 28 10 35 11C35 18 32 22 27 24Z"
                fill="currentColor"
                className="opacity-25"
            />
            <path
                d="M22 39C29 36 35 39 36 45C29 46 25 43 22 39Z"
                fill="currentColor"
                className={cn("opacity-20", accentClassName)}
            />
            <circle
                cx="42"
                cy="18"
                r="2.2"
                fill="currentColor"
                className={cn("opacity-30", accentClassName)}
            />
        </svg>
    );
}

export function WatercolorInsetFrame({
    children,
    as: Component = "div",
    variant = "light",
    sprigSize = "md",
    className,
    innerClassName,
}: WatercolorInsetFrameProps) {
    const isDark = variant === "dark";
    const sprigSizeClass = sprigSize === "sm" ? "size-9 sm:size-10" : "size-12";
    const sprigOffsetClass =
        sprigSize === "sm" ? "top-2 left-2" : "top-2.5 left-2.5 sm:top-3 sm:left-3";
    const sprigTopRightOffset =
        sprigSize === "sm" ? "top-2 right-2" : "top-2.5 right-2.5 sm:top-3 sm:right-3";
    const sprigBottomLeftOffset =
        sprigSize === "sm" ? "bottom-2 left-2" : "bottom-2.5 left-2.5 sm:bottom-3 sm:left-3";
    const sprigBottomRightOffset =
        sprigSize === "sm" ? "bottom-2 right-2" : "bottom-2.5 right-2.5 sm:bottom-3 sm:right-3";

    const sprigColorClass = isDark
        ? "text-nat-on-dark-muted"
        : "text-nat-green";
    const accentColorClass = isDark
        ? "text-nat-accent-soft"
        : "text-nat-accent";

    return (
        <Component
            className={cn(
                "relative overflow-hidden rounded-lg p-[3px]",
                isDark
                    ? "bg-[linear-gradient(125deg,rgba(158,197,173,0.28),rgba(243,223,208,0.18),rgba(255,255,255,0.1),rgba(158,197,173,0.28))]"
                    : "shadow-[0_6px_24px_rgba(20,37,28,0.05)] bg-[linear-gradient(125deg,rgba(31,77,54,0.22),rgba(185,99,47,0.18),rgba(223,234,223,0.9),rgba(31,77,54,0.22))]",
                className,
            )}
        >
            <div
                className={cn(
                    "relative rounded-[6px]",
                    isDark ? "bg-nat-dark/90" : "bg-nat-surface nat-burned-card",
                    innerClassName,
                )}
            >
                {/* Soft watercolor pigment washes around the inset border */}
                <div
                    aria-hidden="true"
                    className={cn(
                        "pointer-events-none absolute inset-0",
                        isDark ? "opacity-40" : "opacity-70",
                    )}
                    style={{
                        backgroundImage: isDark
                            ? "radial-gradient(circle at 0% 0%, rgba(158,197,173,0.22) 0%, transparent 36%), radial-gradient(circle at 100% 0%, rgba(243,223,208,0.14) 0%, transparent 34%), radial-gradient(circle at 100% 100%, rgba(158,197,173,0.22) 0%, transparent 36%), radial-gradient(circle at 0% 100%, rgba(243,223,208,0.14) 0%, transparent 34%)"
                            : "radial-gradient(circle at 0% 0%, rgba(223,234,223,0.85) 0%, transparent 32%), radial-gradient(circle at 100% 0%, rgba(243,223,208,0.65) 0%, transparent 30%), radial-gradient(circle at 100% 100%, rgba(223,234,223,0.85) 0%, transparent 32%), radial-gradient(circle at 0% 100%, rgba(243,223,208,0.65) 0%, transparent 30%)",
                    }}
                />

                {/* Decorative inset double hairline frame */}
                <div
                    aria-hidden="true"
                    className={cn(
                        "pointer-events-none absolute rounded-[4px] border ring-1 ring-inset",
                        sprigSize === "sm"
                            ? "inset-2"
                            : "inset-2.5 sm:inset-3",
                        isDark
                            ? "border-white/15 ring-nat-on-dark-muted/15"
                            : "border-nat-green/20 ring-nat-accent/15",
                    )}
                />

                {/* Botanical watercolor corner sprigs */}
                <CornerWatercolorSprig
                    className={cn(
                        "pointer-events-none absolute",
                        sprigOffsetClass,
                        sprigSizeClass,
                        sprigColorClass,
                    )}
                    accentClassName={accentColorClass}
                />
                <CornerWatercolorSprig
                    className={cn(
                        "pointer-events-none absolute -scale-x-100",
                        sprigTopRightOffset,
                        sprigSizeClass,
                        sprigColorClass,
                    )}
                    accentClassName={accentColorClass}
                />
                <CornerWatercolorSprig
                    className={cn(
                        "pointer-events-none absolute -scale-y-100",
                        sprigBottomLeftOffset,
                        sprigSizeClass,
                        sprigColorClass,
                    )}
                    accentClassName={accentColorClass}
                />
                <CornerWatercolorSprig
                    className={cn(
                        "pointer-events-none absolute -scale-x-100 -scale-y-100",
                        sprigBottomRightOffset,
                        sprigSizeClass,
                        sprigColorClass,
                    )}
                    accentClassName={accentColorClass}
                />

                <div className="relative z-10 h-full">{children}</div>
            </div>
        </Component>
    );
}
