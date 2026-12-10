import leafsWatercolorBg from "@/../images/leafs-background-watercolor.jpg";
import { cn } from "@/lib/utils";

interface FixedBotanicalBgProps {
    variant?: "light" | "dark";
    className?: string;
}

export function FixedBotanicalBg({
    variant = "light",
    className,
}: FixedBotanicalBgProps) {
    const isDark = variant === "dark";

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
            <div
                style={{
                    backgroundImage: `url(${leafsWatercolorBg})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
                className={cn(
                    "absolute inset-0 bg-fixed",
                    isDark
                        ? "opacity-10 invert"
                        : "opacity-65 mix-blend-multiply",
                    className,
                )}
            />

            {/* Feather out the center content zone to preserve text legibility */}
            <div
                className={cn(
                    "absolute inset-0",
                    isDark
                        ? "bg-[radial-gradient(ellipse_68%_78%_at_50%_50%,var(--nat-dark)_28%,color-mix(in_srgb,var(--nat-dark)_75%,transparent)_65%,transparent_100%)]"
                        : "bg-[radial-gradient(ellipse_68%_78%_at_50%_50%,var(--nat-bg)_28%,color-mix(in_srgb,var(--nat-bg)_75%,transparent)_65%,transparent_100%)]",
                )}
            />
        </div>
    );
}
