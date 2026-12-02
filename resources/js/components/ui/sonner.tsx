import { Toaster as Sonner, type ToasterProps } from "sonner";
import {
    CircleCheckIcon,
    InfoIcon,
    TriangleAlertIcon,
    OctagonXIcon,
    Loader2Icon,
} from "lucide-react";

const Toaster = ({ ...props }: ToasterProps) => {
    return (
        <Sonner
            position="bottom-right"
            theme="light"
            className="toaster group z-[100]"
            icons={{
                success: <CircleCheckIcon className="size-4 text-nat-in-stock" />,
                info: <InfoIcon className="size-4 text-nat-green" />,
                warning: <TriangleAlertIcon className="size-4 text-nat-low" />,
                error: <OctagonXIcon className="size-4 text-nat-out" />,
                loading: <Loader2Icon className="size-4 animate-spin text-nat-green" />,
            }}
            style={
                {
                    "--normal-bg": "var(--nat-surface)",
                    "--normal-text": "var(--nat-ink)",
                    "--normal-border": "var(--nat-line)",
                    "--border-radius": "6px",
                } as React.CSSProperties
            }
            toastOptions={{
                classNames: {
                    toast: "cn-toast shadow-lg border border-nat-line",
                },
            }}
            {...props}
        />
    );
};

export { Toaster };
