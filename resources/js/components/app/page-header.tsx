import * as React from "react";
import { cn } from "@/lib/utils";

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    as?: HeadingTag;
    badgeText?: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    actions?: React.ReactNode;
}

export function PageHeader({
    as: TitleTag = "h1",
    badgeText,
    title,
    description,
    actions,
    className,
    ...props
}: PageHeaderProps) {
    return (
        <div
            className={cn(
                "w-full pt-4 pb-8 border-b border-nat-line mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6",
                className,
            )}
            {...props}
        >
            <div className="max-w-3xl">
                {badgeText && (
                    <p className="nat-eyebrow mb-2.5">{badgeText}</p>
                )}
                <TitleTag className="font-serif-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-nat-dark">
                    {title}
                </TitleTag>
                {description && (
                    <p className="mt-3 text-base text-nat-muted leading-relaxed max-w-2xl">
                        {description}
                    </p>
                )}
            </div>
            {actions && <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>}
        </div>
    );
}

PageHeader.displayName = "PageHeader";
