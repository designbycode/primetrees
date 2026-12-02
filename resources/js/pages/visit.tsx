import React, { useState } from "react";
import { Clock, MapPin, Phone, Truck } from "lucide-react";
import { toast } from "sonner";
import Wrapper from "@/components/app/wrapper";
import { PageHeader } from "@/components/app/page-header";

const CONTACT_ROLES = [
    "Landscape Architect",
    "Landscape Contractor",
    "Property Developer",
    "Municipality",
    "School / Institution",
    "General Public (2000L Mature)",
];

const INQUIRY_TYPES = [
    "Schedule Nursery Tour",
    "Wholesale Order & Delivery",
    "Mature Tree (2000L) Public Sale",
    "General Horticultural Inquiry",
];

export default function VisitPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [company, setCompany] = useState("");
    const [role, setRole] = useState(CONTACT_ROLES[0]);
    const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const next: Record<string, string> = {};
        if (!name.trim()) {
            next.name = "Please enter your name.";
        }
        if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            next.email = "Please enter a valid email address.";
        }
        if (!phone.trim()) {
            next.phone = "Please enter your phone number.";
        }
        setErrors(next);
        if (Object.keys(next).length > 0) {
            return;
        }

        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            toast.success(
                `${inquiryType} request sent. Bruce and the Prime Trees team will respond within 1 business day.`,
            );
            setName("");
            setEmail("");
            setPhone("");
            setCompany("");
            setMessage("");
            setErrors({});
        }, 700);
    };

    return (
        <Wrapper className="py-10 md:py-14">
            <PageHeader
                badgeText="Logistics, Delivery & Nursery Tours"
                title="Delivery & nursery visits"
                description="Visitors are welcome at Mistico Farm in Paarl to tour our 20-hectare nursery, inspect uniform batches, or arrange end-to-end flatbed and crane-assisted delivery to your site."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Left Column: Logistics & Nursery Details */}
                <div className="lg:col-span-5 space-y-6">
                    <section className="rounded-md border border-nat-line bg-nat-surface p-6 space-y-5">
                        <h2 className="font-serif-display text-2xl font-semibold text-nat-dark">
                            Nursery details
                        </h2>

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
                                        Mistico Equestrian Centre, R312,
                                        Suid-Agter-Paarl Rd, Paarl, 7630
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
                                        Monday to Friday: 08:00 – 17:00
                                    </span>
                                    <span className="block text-xs text-nat-muted">
                                        Saturday &amp; Sunday: Closed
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
                                        href="tel:0213005883"
                                        className="font-semibold text-nat-green hover:underline nat-tabular block"
                                    >
                                        021 300 5883
                                    </a>
                                    <a
                                        href="mailto:bruce@primetrees.co.za"
                                        className="text-xs text-nat-muted hover:underline"
                                    >
                                        bruce@primetrees.co.za
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-md border border-nat-line bg-nat-surface-alt p-6 space-y-4">
                        <div className="flex items-center gap-2.5">
                            <Truck
                                className="size-5 text-nat-green"
                                strokeWidth={1.75}
                                aria-hidden="true"
                            />
                            <h2 className="font-serif-display text-xl font-semibold text-nat-dark">
                                Delivery &amp; fleet logistics
                            </h2>
                        </div>
                        <dl className="space-y-3 text-sm">
                            <div>
                                <dt className="font-semibold text-nat-dark">
                                    Delivery regions
                                </dt>
                                <dd className="text-nat-muted">
                                    Cape Town metro, Paarl, Stellenbosch,
                                    Franschhoek, Winelands, wider Western Cape,
                                    and scheduled national bulk freight.
                                </dd>
                            </div>
                            <div>
                                <dt className="font-semibold text-nat-dark">
                                    Truck types &amp; offloading
                                </dt>
                                <dd className="text-nat-muted">
                                    Flatbed wholesale trucks for 100L–500L
                                    batches and crane-equipped transport for
                                    1000L–2000L mature specimen placement.
                                </dd>
                            </div>
                            <div>
                                <dt className="font-semibold text-nat-dark">
                                    Lead times
                                </dt>
                                <dd className="text-nat-muted">
                                    Standard Western Cape orders dispatch within
                                    3–5 business days once stock is tagged and
                                    prepared.
                                </dd>
                            </div>
                        </dl>
                    </section>
                </div>

                {/* Right Column: Contact / Visit Booking Form */}
                <div className="lg:col-span-7 rounded-md border border-nat-line bg-nat-surface p-6 sm:p-8">
                    <h2 className="font-serif-display text-2xl font-semibold text-nat-dark">
                        Book a visit or contact sales
                    </h2>
                    <p className="mt-1.5 text-sm text-nat-muted">
                        Let us know when you would like to visit Mistico Farm or
                        what stock your project requires.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="mt-6 space-y-4"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label
                                    htmlFor="visit-name"
                                    className="block text-sm font-medium text-nat-ink mb-1.5"
                                >
                                    Full Name <span className="text-nat-out">*</span>
                                </label>
                                <input
                                    id="visit-name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full h-11 rounded-sm border border-nat-line px-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                                />
                                {errors.name && (
                                    <p className="mt-1 text-xs text-nat-out">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="visit-company"
                                    className="block text-sm font-medium text-nat-ink mb-1.5"
                                >
                                    Company / Practice
                                </label>
                                <input
                                    id="visit-company"
                                    type="text"
                                    value={company}
                                    onChange={(e) => setCompany(e.target.value)}
                                    className="w-full h-11 rounded-sm border border-nat-line px-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="visit-phone"
                                    className="block text-sm font-medium text-nat-ink mb-1.5"
                                >
                                    Phone <span className="text-nat-out">*</span>
                                </label>
                                <input
                                    id="visit-phone"
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="w-full h-11 rounded-sm border border-nat-line px-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                                />
                                {errors.phone && (
                                    <p className="mt-1 text-xs text-nat-out">
                                        {errors.phone}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="visit-email"
                                    className="block text-sm font-medium text-nat-ink mb-1.5"
                                >
                                    Email <span className="text-nat-out">*</span>
                                </label>
                                <input
                                    id="visit-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full h-11 rounded-sm border border-nat-line px-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                                />
                                {errors.email && (
                                    <p className="mt-1 text-xs text-nat-out">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="visit-role"
                                    className="block text-sm font-medium text-nat-ink mb-1.5"
                                >
                                    I&apos;m a
                                </label>
                                <select
                                    id="visit-role"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                                >
                                    {CONTACT_ROLES.map((r) => (
                                        <option key={r} value={r}>
                                            {r}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="visit-type"
                                    className="block text-sm font-medium text-nat-ink mb-1.5"
                                >
                                    Enquiry Type
                                </label>
                                <select
                                    id="visit-type"
                                    value={inquiryType}
                                    onChange={(e) =>
                                        setInquiryType(e.target.value)
                                    }
                                    className="w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                                >
                                    {INQUIRY_TYPES.map((t) => (
                                        <option key={t} value={t}>
                                            {t}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="visit-message"
                                className="block text-sm font-medium text-nat-ink mb-1.5"
                            >
                                Short Message
                            </label>
                            <textarea
                                id="visit-message"
                                rows={4}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Preferred visit date/time, or species and delivery address..."
                                className="w-full rounded-sm border border-nat-line p-3 text-base focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                            />
                        </div>

                        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-nat-line">
                            <p className="text-xs text-nat-muted">
                                We confirm all nursery visits and wholesale
                                enquiries within 1 business day.
                            </p>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="nat-btn nat-btn--primary shrink-0"
                            >
                                {isSubmitting ? "Sending..." : "Send message"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Wrapper>
    );
}
