import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import Wrapper from "@/components/app/wrapper";
import { NURSERY_CONTACT } from "@/data/nursery-profile";

const customIcon = L.divIcon({
    html: `
        <div class="relative flex items-center justify-center">
            <div class="relative flex items-center justify-center w-11 h-11 rounded-full bg-nat-green text-nat-on-dark border-2 border-nat-bg shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22h8"/><path d="M12 18v4"/><path d="M12 18c-3.3 0-6-2.7-6-6 0-1.8.8-3.4 2-4.5.3-.3.4-.7.3-1.1-.3-1.3.2-2.7 1.2-3.6 1-1 2.3-1.3 3.6-1.1.4.1.8-.1 1.1-.3C15 1 17.3 1 19 2.5c1.4 1.3 1.9 3.2 1.3 5-.1.4.1.8.4 1.1 1 1.1 1.6 2.6 1.6 4.4 0 3.3-2.7 6-6 6Z"/></svg>
            </div>
        </div>
    `,
    className: "custom-leaflet-icon",
    iconSize: [44, 44],
    iconAnchor: [22, 44],
    popupAnchor: [0, -44],
});

export default function MapSection() {
    const position: [number, number] = [-33.7599571, 18.8092257];

    return (
        <section className="relative w-full overflow-hidden border-t border-nat-line bg-nat-surface-alt py-16 print:hidden">
            {/* Subtle watercolor outline map of Mistico Farm / R312 Paarl */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-cover bg-center bg-fixed opacity-35"
                style={{
                    backgroundImage:
                        "url('/images/nursery/map-location-watercolor.jpg')",
                }}
            />
            {/*<div*/}
            {/*    aria-hidden="true"*/}
            {/*    className="pointer-events-none absolute inset-0 bg-linear-to-b from-nat-surface-alt/80 via-nat-surface-alt/55 to-nat-surface-alt/80"*/}
            {/*/>*/}
            <Wrapper className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Information Card */}
                <div className="lg:col-span-5 flex flex-col justify-between p-7 md:p-8 bg-nat-surface border border-nat-line rounded-md shadow-[0_6px_24px_rgba(20,37,28,0.06)]">
                    <div className="space-y-6">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <span className="nat-eyebrow">
                                    Visit &amp; Collection
                                </span>
                                <h2 className="mt-2 font-serif-display text-3xl font-semibold tracking-tight text-nat-dark">
                                    Mistico Farm, Paarl
                                </h2>
                            </div>
                            <img
                                src="/images/nursery/nursery-watercolor-pin.jpg"
                                alt="Watercolor illustration of Mistico Farm nursery signpost"
                                loading="lazy"
                                className="size-20 shrink-0 object-contain mix-blend-multiply"
                            />
                        </div>
                        <p className="text-sm text-nat-muted leading-relaxed">
                            Visitors are welcome at the farm nursery to tour
                            our 20-hectare facilities, tag specific
                            specimens for your project, and browse our range
                            of 100L to 2000L stock.
                        </p>

                        <div className="space-y-4 pt-2 border-t border-nat-line">
                            <div className="flex items-start gap-3.5">
                                <MapPin
                                    className="size-5 text-nat-green shrink-0 mt-0.5"
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                />
                                <div>
                                    <span className="block text-xs font-semibold uppercase tracking-wider text-nat-muted">
                                        Address
                                    </span>
                                    <span className="text-sm font-medium text-nat-ink">
                                        {NURSERY_CONTACT.fullAddress}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-start gap-3.5">
                                <Clock
                                    className="size-5 text-nat-green shrink-0 mt-0.5"
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                />
                                <div>
                                    <span className="block text-xs font-semibold uppercase tracking-wider text-nat-muted">
                                        Opening Hours
                                    </span>
                                    <span className="text-sm font-medium text-nat-ink nat-tabular">
                                        {NURSERY_CONTACT.weekdayHours}
                                    </span>
                                    <span className="block text-xs text-nat-muted">
                                        {NURSERY_CONTACT.weekendHours}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-start gap-3.5">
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
                                        className="text-sm font-semibold text-nat-green hover:underline nat-tabular"
                                    >
                                        {NURSERY_CONTACT.phoneDisplay}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-nat-line">
                        <a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${position[0]},${position[1]}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nat-btn nat-btn--primary w-full sm:w-auto"
                        >
                            <Navigation className="size-4" aria-hidden="true" />
                            <span>Get Directions</span>
                        </a>
                    </div>
                </div>

                {/* Leaflet Map */}
                <div className="lg:col-span-7 h-[380px] lg:h-auto min-h-[380px] w-full rounded-md border border-nat-line overflow-hidden relative z-0 shadow-[0_6px_24px_rgba(20,37,28,0.06)]">
                    <MapContainer
                        center={position}
                        zoom={13}
                        scrollWheelZoom={false}
                        className="w-full h-full"
                    >
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={position} icon={customIcon}>
                            <Popup>
                                <div className="p-1">
                                    <p className="font-serif-display font-semibold text-sm text-nat-dark">
                                        Prime Trees Wholesale Nursery
                                    </p>
                                    <p className="text-xs text-nat-muted">
                                        Mistico Equestrian Centre, R312, Paarl
                                    </p>
                                </div>
                            </Popup>
                        </Marker>
                    </MapContainer>
                </div>
            </Wrapper>
        </section>
    );
}
