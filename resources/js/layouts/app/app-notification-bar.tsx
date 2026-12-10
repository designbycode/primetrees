import { useEffect, useState } from "react";
import { Clock, MapPin } from "lucide-react";
import Wrapper from "@/components/app/wrapper";
import { useSiteSettings } from "@/hooks/use-site-settings";

const FIXED_SA_HOLIDAYS = new Set([
    "01-01", // New Year's Day
    "03-21", // Human Rights Day
    "04-27", // Freedom Day
    "05-01", // Workers' Day
    "06-16", // Youth Day
    "08-09", // National Women's Day
    "09-24", // Heritage Day
    "12-16", // Day of Reconciliation
    "12-25", // Christmas Day
    "12-26", // Day of Goodwill
]);

function checkNurseryOpen(): boolean {
    try {
        const now = new Date();
        const parts = new Intl.DateTimeFormat("en-ZA", {
            timeZone: "Africa/Johannesburg",
            weekday: "short",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
        }).formatToParts(now);

        const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
        const weekday = map.weekday;
        const monthDay = `${map.month}-${map.day}`;
        const hour = parseInt(map.hour, 10);

        if (weekday === "Sat" || weekday === "Sun") {
            return false;
        }
        if (FIXED_SA_HOLIDAYS.has(monthDay)) {
            return false;
        }

        return hour >= 8 && hour < 17;
    } catch {
        return false;
    }
}

export default function AppNotificationBar() {
    const [isOpenNow, setIsOpenNow] = useState<boolean | null>(null);
    const settings = useSiteSettings();

    useEffect(() => {
        setIsOpenNow(checkNurseryOpen());
        const timer = window.setInterval(() => {
            setIsOpenNow(checkNurseryOpen());
        }, 60_000);
        return () => window.clearInterval(timer);
    }, []);

    if (!settings.show_notification_bar) {
        return null;
    }

    return (
        <div className="bg-nat-dark text-nat-on-dark text-xs border-b mb-3 border-white/10 print:hidden">
            <Wrapper className="py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
                <div className="flex items-center gap-1.5 text-nat-on-dark/85">
                    <MapPin
                        className="size-3.5 text-nat-on-dark-muted shrink-0"
                        aria-hidden="true"
                    />
                    <span>
                        {settings.notification_bar_text || settings.fullAddress}
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-nat-on-dark/90">
                    <span className="inline-flex items-center gap-1.5 nat-tabular">
                        <Clock
                            className="size-3.5 text-nat-on-dark-muted shrink-0"
                            aria-hidden="true"
                        />
                        <span>
                            {settings.weekday_hours} (Closed on public holidays)
                        </span>
                    </span>

                    {isOpenNow !== null && (
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 text-[11px] font-semibold ${
                                isOpenNow
                                    ? "bg-nat-in-stock/30 text-nat-in-stock-soft border border-nat-on-dark-muted/30"
                                    : "bg-white/10 text-nat-on-dark/80 border border-white/15"
                            }`}
                        >
                            <span
                                aria-hidden="true"
                                className={`size-1.5 rounded-full ${
                                    isOpenNow
                                        ? "bg-nat-in-stock-dot"
                                        : "bg-nat-on-dark/50"
                                }`}
                            />
                            <span>{isOpenNow ? "Open now" : "Closed now"}</span>
                        </span>
                    )}
                </div>
            </Wrapper>
        </div>
    );
}
