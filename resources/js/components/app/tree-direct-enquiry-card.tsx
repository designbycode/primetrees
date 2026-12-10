import React, { useState } from "react";
import { toast } from "sonner";
import { useSiteSettings } from "@/hooks/use-site-settings";

interface TreeDirectEnquiryCardProps {
    commonName: string;
    botanicalName: string;
    initialSize: string;
}

export function TreeDirectEnquiryCard({
    commonName,
    botanicalName,
    initialSize,
}: TreeDirectEnquiryCardProps) {
    const settings = useSiteSettings();
    const [enquirySize, setEnquirySize] = useState(initialSize);
    const [enquiryQuantity, setEnquiryQuantity] = useState(1);
    const [enquiryName, setEnquiryName] = useState("");
    const [enquiryEmail, setEnquiryEmail] = useState("");
    const [enquiryCompany, setEnquiryCompany] = useState("");
    const [enquiryMessage, setEnquiryMessage] = useState(
        `Hello, I would like to request availability and wholesale pricing for ${commonName} (${botanicalName}).`,
    );
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleEnquirySubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!enquiryName.trim() || !enquiryEmail.trim()) {
            toast.error("Please fill in your name and email address.");
            return;
        }
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            toast.success(
                `Quote request for ${commonName} sent. Our Paarl sales team will respond within 1 business day.`,
            );
            setEnquiryName("");
            setEnquiryEmail("");
            setEnquiryCompany("");
            setEnquiryQuantity(1);
        }, 700);
    };

    return (
        <section
            aria-labelledby="direct-quote-heading"
            className="rounded-md border border-nat-line bg-nat-surface p-6"
        >
            <h2
                id="direct-quote-heading"
                className="font-serif-display text-xl font-semibold text-nat-dark mb-4"
            >
                Enquire about {commonName}
            </h2>
            <form onSubmit={handleEnquirySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label
                            htmlFor="tree-enq-size"
                            className="block text-sm font-medium text-nat-ink mb-1"
                        >
                            Container Size
                        </label>
                        <input
                            id="tree-enq-size"
                            type="text"
                            value={enquirySize}
                            onChange={(e) => setEnquirySize(e.target.value)}
                            className="w-full h-11 rounded-sm border border-nat-line px-3 text-base"
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="tree-enq-qty"
                            className="block text-sm font-medium text-nat-ink mb-1"
                        >
                            Quantity
                        </label>
                        <input
                            id="tree-enq-qty"
                            type="number"
                            min={1}
                            value={enquiryQuantity}
                            onChange={(e) =>
                                setEnquiryQuantity(
                                    Math.max(
                                        1,
                                        parseInt(e.target.value, 10) || 1,
                                    ),
                                )
                            }
                            className="w-full h-11 rounded-sm border border-nat-line px-3 text-base nat-tabular"
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="tree-enq-name"
                            className="block text-sm font-medium text-nat-ink mb-1"
                        >
                            Your Name *
                        </label>
                        <input
                            id="tree-enq-name"
                            type="text"
                            required
                            value={enquiryName}
                            onChange={(e) => setEnquiryName(e.target.value)}
                            className="w-full h-11 rounded-sm border border-nat-line px-3 text-base"
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="tree-enq-email"
                            className="block text-sm font-medium text-nat-ink mb-1"
                        >
                            Email *
                        </label>
                        <input
                            id="tree-enq-email"
                            type="email"
                            required
                            value={enquiryEmail}
                            onChange={(e) => setEnquiryEmail(e.target.value)}
                            className="w-full h-11 rounded-sm border border-nat-line px-3 text-base"
                        />
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="tree-enq-company"
                        className="block text-sm font-medium text-nat-ink mb-1"
                    >
                        Company / Practice
                    </label>
                    <input
                        id="tree-enq-company"
                        type="text"
                        value={enquiryCompany}
                        onChange={(e) => setEnquiryCompany(e.target.value)}
                        className="w-full h-11 rounded-sm border border-nat-line px-3 text-base"
                    />
                </div>

                <div>
                    <label
                        htmlFor="tree-enq-msg"
                        className="block text-sm font-medium text-nat-ink mb-1"
                    >
                        Message
                    </label>
                    <textarea
                        id="tree-enq-msg"
                        rows={3}
                        value={enquiryMessage}
                        onChange={(e) => setEnquiryMessage(e.target.value)}
                        className="w-full rounded-sm border border-nat-line p-3 text-base"
                    />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                    <span className="text-xs text-nat-muted">
                        Response within 1 business day · {settings.phone}
                    </span>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="nat-btn nat-btn--primary"
                    >
                        {isSubmitting ? "Sending..." : "Send enquiry"}
                    </button>
                </div>
            </form>
        </section>
    );
}
