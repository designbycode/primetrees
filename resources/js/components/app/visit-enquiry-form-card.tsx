import React, { useState } from "react";
import { toast } from "sonner";
import { BUYER_ROLES } from "@/data/nursery-profile";
import { useSiteSettings } from "@/hooks/use-site-settings";

const INQUIRY_TYPES = [
    "Schedule Nursery Tour",
    "Wholesale Order & Delivery",
    "Mature Tree (2000L) Public Sale",
    "General Horticultural Inquiry",
];

export function VisitEnquiryFormCard() {
    const settings = useSiteSettings();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [company, setCompany] = useState("");
    const [role, setRole] = useState<string>(BUYER_ROLES[0]);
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
                `${inquiryType} request sent. ${settings.contact_person} and the Prime Trees team will respond within 1 business day.`,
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
        <div className="lg:col-span-7 rounded-md border border-nat-line bg-nat-surface p-6 sm:p-8">
            <h2 className="font-serif-display text-2xl font-semibold text-nat-dark">
                Book a visit or contact sales
            </h2>
            <p className="mt-1.5 text-sm text-nat-muted">
                Let us know when you would like to visit Mistico Farm or what
                stock your project requires.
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
                            {BUYER_ROLES.map((r) => (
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
                            onChange={(e) => setInquiryType(e.target.value)}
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
                        We confirm all nursery visits and wholesale enquiries
                        within 1 business day.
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
    );
}
