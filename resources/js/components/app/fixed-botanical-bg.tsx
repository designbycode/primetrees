import { cn } from "@/lib/utils";

interface FixedBotanicalBgProps {
    variant?: "light" | "dark";
    className?: string;
}

export function FixedBotanicalBg({
    variant = "light",
    className,
}: FixedBotanicalBgProps) {
    const src =
        variant === "dark"
            ? "/images/nursery/trees-frame-dark.png"
            : "/images/nursery/trees-frame-light.png";

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
            <div
                style={{
                    backgroundImage: `url(${src})`,
                    backgroundRepeat: "repeat-y",
                    backgroundSize: "100% auto",
                    backgroundPosition: "center top",
                }}
                className={cn(
                    "absolute inset-0 bg-fixed opacity-5",
                    className,
                )}
            />
        </div>
    );
}
