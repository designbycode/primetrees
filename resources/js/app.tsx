import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppLayout from "@/layouts/app-layout";

const appName = import.meta.env.VITE_APP_NAME || "Prime Trees";

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob("./pages/**/*.tsx"),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);
        root.render(<App {...props} />);
    },
    layout: (name) => {
        switch (true) {
            case name === "welcome":
            case name === "error":
                return null;

            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app: any) {
        return (
            <TooltipProvider delayDuration={0}>
                {app}
            </TooltipProvider>
        );
    },
    progress: {
        color: "var(--nat-green)",
    },
});
