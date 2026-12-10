import { usePage } from "@inertiajs/react";
import { NURSERY_CONTACT } from "@/data/nursery-profile";

export interface SiteSettings {
    contact_person: string;
    phone: string;
    email: string;
    whatsapp: string;
    farm_name: string;
    street_address: string;
    city_postal: string;
    weekday_hours: string;
    weekend_hours: string;
    map_latitude: string;
    map_longitude: string;
    facebook_url: string;
    instagram_url: string;
    youtube_url: string;
    linkedin_url: string;
    show_notification_bar: boolean;
    notification_bar_text: string;
    backup_notification_email: string;
}

export interface SocialLinkItem {
    label: string;
    href: string;
}

export interface ResolvedSiteSettings extends SiteSettings {
    phoneHref: string;
    emailHref: string;
    fullAddress: string;
    mapPosition: [number, number];
    socialLinks: SocialLinkItem[];
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
    contact_person: "Bruce Stewart",
    phone: NURSERY_CONTACT.phoneDisplay,
    email: NURSERY_CONTACT.email,
    whatsapp: "",
    farm_name: NURSERY_CONTACT.farmName,
    street_address: NURSERY_CONTACT.street,
    city_postal: NURSERY_CONTACT.cityPostal,
    weekday_hours: NURSERY_CONTACT.weekdayHours,
    weekend_hours: NURSERY_CONTACT.weekendHours,
    map_latitude: "-33.7599571",
    map_longitude: "18.8092257",
    facebook_url: "https://www.facebook.com/primetrees/",
    instagram_url: "https://www.instagram.com/primetrees/",
    youtube_url: "https://www.youtube.com/channel/UC7mM3h6d8v6W2k9M3h6d8v6",
    linkedin_url: "",
    show_notification_bar: true,
    notification_bar_text: "",
    backup_notification_email: NURSERY_CONTACT.email,
};

function toPhoneHref(phone: string): string {
    const cleaned = phone.replace(/[^\d+]/g, "");
    return cleaned ? `tel:${cleaned}` : NURSERY_CONTACT.phoneHref;
}

function parseCoordinate(value: string, fallback: number): number {
    const parsed = Number.parseFloat(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}

export function resolveSiteSettings(
    raw?: Partial<SiteSettings> | null,
): ResolvedSiteSettings {
    const merged: SiteSettings = {
        ...DEFAULT_SITE_SETTINGS,
        ...(raw ?? {}),
        contact_person:
            raw?.contact_person?.trim() || DEFAULT_SITE_SETTINGS.contact_person,
        phone: raw?.phone?.trim() || DEFAULT_SITE_SETTINGS.phone,
        email: raw?.email?.trim() || DEFAULT_SITE_SETTINGS.email,
        whatsapp: raw?.whatsapp?.trim() ?? DEFAULT_SITE_SETTINGS.whatsapp,
        farm_name: raw?.farm_name?.trim() || DEFAULT_SITE_SETTINGS.farm_name,
        street_address:
            raw?.street_address?.trim() || DEFAULT_SITE_SETTINGS.street_address,
        city_postal:
            raw?.city_postal?.trim() || DEFAULT_SITE_SETTINGS.city_postal,
        weekday_hours:
            raw?.weekday_hours?.trim() || DEFAULT_SITE_SETTINGS.weekday_hours,
        weekend_hours:
            raw?.weekend_hours?.trim() || DEFAULT_SITE_SETTINGS.weekend_hours,
        map_latitude:
            raw?.map_latitude?.trim() || DEFAULT_SITE_SETTINGS.map_latitude,
        map_longitude:
            raw?.map_longitude?.trim() || DEFAULT_SITE_SETTINGS.map_longitude,
        facebook_url:
            raw?.facebook_url !== undefined
                ? raw.facebook_url.trim()
                : DEFAULT_SITE_SETTINGS.facebook_url,
        instagram_url:
            raw?.instagram_url !== undefined
                ? raw.instagram_url.trim()
                : DEFAULT_SITE_SETTINGS.instagram_url,
        youtube_url:
            raw?.youtube_url !== undefined
                ? raw.youtube_url.trim()
                : DEFAULT_SITE_SETTINGS.youtube_url,
        linkedin_url:
            raw?.linkedin_url !== undefined
                ? raw.linkedin_url.trim()
                : DEFAULT_SITE_SETTINGS.linkedin_url,
        show_notification_bar:
            raw?.show_notification_bar ??
            DEFAULT_SITE_SETTINGS.show_notification_bar,
        notification_bar_text:
            raw?.notification_bar_text?.trim() ??
            DEFAULT_SITE_SETTINGS.notification_bar_text,
        backup_notification_email:
            raw?.backup_notification_email?.trim() ||
            DEFAULT_SITE_SETTINGS.backup_notification_email,
    };

    const addressParts = [
        merged.farm_name,
        merged.street_address,
        merged.city_postal,
    ].filter(Boolean);

    const socialLinks: SocialLinkItem[] = [
        { label: "Facebook", href: merged.facebook_url },
        { label: "Instagram", href: merged.instagram_url },
        { label: "YouTube", href: merged.youtube_url },
        { label: "LinkedIn", href: merged.linkedin_url },
    ].filter((item) => item.href.length > 0);

    return {
        ...merged,
        phoneHref: toPhoneHref(merged.phone),
        emailHref: `mailto:${merged.email}`,
        fullAddress: addressParts.join(", "),
        mapPosition: [
            parseCoordinate(merged.map_latitude, -33.7599571),
            parseCoordinate(merged.map_longitude, 18.8092257),
        ],
        socialLinks,
    };
}

export function useSiteSettings(): ResolvedSiteSettings {
    const page = usePage<{ siteSettings?: Partial<SiteSettings> }>();
    return resolveSiteSettings(page.props.siteSettings);
}
