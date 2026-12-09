import { Clock, MapPin, Phone } from "lucide-react";
import { WatercolorInsetFrame } from "@/components/app/watercolor-inset-frame";
import { NURSERY_CONTACT } from "@/data/nursery-profile";

export function NurseryDetailsCard() {
    return (
        <WatercolorInsetFrame
            as="section"
            variant="light"
            sprigSize="sm"
            innerClassName="p-6 sm:p-7"
        >
            <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                    <h2 className="font-serif-display text-2xl font-semibold text-nat-dark">
                        Nursery details
                    </h2>
                    <img
                        src="/images/nursery/nursery-watercolor-pin.jpg"
                        alt="Watercolor illustration of Mistico Farm nursery signpost"
                        loading="lazy"
                        className="size-16 shrink-0 object-contain mix-blend-multiply"
                    />
                </div>

                <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                        <MapPin
                            className="size-5 text-nat-green shrink-0 mt-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                        />
                        <div>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-nat-muted">
                                Farm Address
                            </span>
                            <span className="text-nat-ink font-medium">
                                {NURSERY_CONTACT.fullAddress}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Clock
                            className="size-5 text-nat-green shrink-0 mt-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                        />
                        <div>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-nat-muted">
                                Opening Hours
                            </span>
                            <span className="text-nat-ink font-medium nat-tabular">
                                {NURSERY_CONTACT.weekdayHours}
                            </span>
                            <span className="block text-xs text-nat-muted">
                                {NURSERY_CONTACT.weekendHours}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Phone
                            className="size-5 text-nat-green shrink-0 mt-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                        />
                        <div>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-nat-muted">
                                Sales Desk
                            </span>
                            <a
                                href={NURSERY_CONTACT.phoneHref}
                                className="font-semibold text-nat-green hover:underline nat-tabular block"
                            >
                                {NURSERY_CONTACT.phoneDisplay}
                            </a>
                            <a
                                href={NURSERY_CONTACT.emailHref}
                                className="text-xs text-nat-muted hover:underline"
                            >
                                {NURSERY_CONTACT.email}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </WatercolorInsetFrame>
    );
}
