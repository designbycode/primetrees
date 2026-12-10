import { Link } from "@inertiajs/react";
import { Home, Trees } from "lucide-react";
import Wrapper from "@/components/app/wrapper";
import { FixedBotanicalBg } from "@/components/app/fixed-botanical-bg";
import { availabilityList, home, trees } from "@/routes";

interface ErrorPageProps {
    status: number;
}

const ERROR_COPY: Record<number, { title: string; description: string }> = {
    404: {
        title: "Page not found",
        description:
            "The page or tree specimen you were looking for could not be found at this address.",
    },
    403: {
        title: "Access restricted",
        description:
            "You do not have permission to view this section of the Prime Trees site.",
    },
    500: {
        title: "Something went wrong",
        description:
            "We encountered an unexpected server issue. Please try again or call our sales desk on 021 300 5883.",
    },
    503: {
        title: "Temporarily unavailable",
        description:
            "The nursery catalogue is undergoing brief maintenance. Please check back shortly.",
    },
};

import { useSiteSettings } from "@/hooks/use-site-settings";

export default function ErrorPage({ status }: ErrorPageProps) {
    const settings = useSiteSettings();
    const info =
        status === 500
            ? {
                  title: "Something went wrong",
                  description: `We encountered an unexpected server issue. Please try again or call our sales desk on ${settings.phone}.`,
              }
            : ERROR_COPY[status] || {
                  title: "Unexpected error",
                  description:
                      "An unexpected error occurred. Return to the homepage or browse our availability list.",
              };

    return (
        <div className="relative overflow-hidden min-h-screen bg-nat-bg text-nat-ink flex items-center">
            <FixedBotanicalBg variant="light" />
            <Wrapper className="relative z-10 py-20 text-center max-w-xl">
                <img
                    src="/images/nursery/botanical-watercolor-sapling.jpg"
                    alt="Watercolor illustration of a young specimen sapling"
                    className="mx-auto mb-4 size-28 object-contain mix-blend-multiply"
                />
                <p className="nat-eyebrow mb-3 nat-tabular">Error {status}</p>
                <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-nat-dark">
                    {info.title}
                </h1>
                <p className="mt-4 text-base text-nat-muted leading-relaxed">
                    {info.description}
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link href={home.url()} className="nat-btn nat-btn--primary">
                        <Home className="size-4" aria-hidden="true" />
                        <span>Back to homepage</span>
                    </Link>
                    <Link
                        href={trees.url()}
                        className="nat-btn nat-btn--secondary"
                    >
                        <Trees className="size-4" aria-hidden="true" />
                        <span>View our trees</span>
                    </Link>
                    <Link
                        href={availabilityList.url()}
                        className="nat-btn nat-btn--secondary"
                    >
                        Availability list
                    </Link>
                </div>
            </Wrapper>
        </div>
    );
}
