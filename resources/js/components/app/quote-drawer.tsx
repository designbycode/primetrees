import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { useQuoteBasket } from "@/hooks/use-quote-basket";

const BUYER_ROLES = [
    "Landscape Architect",
    "Landscape Contractor",
    "Property Developer",
    "Municipality",
    "School / Institution",
    "General Public (2000L Mature)",
];

export function QuoteDrawer() {
    const {
        items,
        isOpen,
        closeQuoteDrawer,
        updateQuantity,
        removeItem,
        clearBasket,
    } = useQuoteBasket();

    const [name, setName] = useState("");
    const [company, setCompany] = useState("");
    const [role, setRole] = useState(BUYER_ROLES[0]);
    const [deliveryArea, setDeliveryArea] = useState("");
    const [timeline, setTimeline] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [notes, setNotes] = useState("");
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            return;
        }
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                closeQuoteDrawer();
            }
        };
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [isOpen, closeQuoteDrawer]);

    const validate = (): boolean => {
        const next: Record<string, string> = {};
        if (!name.trim()) {
            next.name = "Please enter your full name.";
        }
        if (!phone.trim()) {
            next.phone = "Please enter a contact phone number.";
        }
        if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            next.email = "Please enter a valid email address.";
        }
        if (items.length === 0 && !notes.trim()) {
            next.notes =
                "Add trees to your quote basket or specify the species and quantities you require.";
        }
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) {
            return;
        }

        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            toast.success(
                "Trade quote request received. Bruce Stewart and our Paarl sales team will respond within 1 business day.",
            );
            clearBasket();
            setName("");
            setCompany("");
            setDeliveryArea("");
            setTimeline("");
            setPhone("");
            setEmail("");
            setNotes("");
            setErrors({});
            closeQuoteDrawer();
        }, 700);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed inset-0 z-50 flex justify-end bg-nat-dark/60 backdrop-blur-[2px]"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="quote-drawer-title"
                    onClick={closeQuoteDrawer}
                >
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{
                            type: "spring",
                            stiffness: 340,
                            damping: 24,
                            mass: 0.9,
                        }}
                        className="relative flex h-full w-full max-w-xl flex-col bg-nat-bg text-nat-ink shadow-2xl border-l border-nat-line"
                        onClick={(e) => e.stopPropagation()}
                    >
                {/* Header */}
                <div className="flex items-start justify-between border-b border-nat-line bg-nat-surface px-6 py-5">
                    <div>
                        <span className="nat-eyebrow">Wholesale Trade Desk</span>
                        <h2
                            id="quote-drawer-title"
                            className="mt-1 font-serif-display text-2xl font-semibold tracking-tight text-nat-dark"
                        >
                            Request a trade quote
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={closeQuoteDrawer}
                        className="flex size-11 items-center justify-center rounded-sm border border-nat-line text-nat-ink hover:bg-nat-surface-alt focus-visible:outline-3 focus-visible:outline-nat-accent"
                        aria-label="Close quote drawer"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                {/* Scrollable Body */}
                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex-1 overflow-y-auto px-6 py-6 space-y-6"
                >
                    {/* Quote Basket Section */}
                    <section aria-label="Selected trees in quote basket">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-nat-muted">
                                Quote Basket ({items.length}{" "}
                                {items.length === 1 ? "line" : "lines"})
                            </h3>
                            {items.length > 0 && (
                                <button
                                    type="button"
                                    onClick={clearBasket}
                                    className="text-xs font-medium text-nat-out hover:underline"
                                >
                                    Clear all
                                </button>
                            )}
                        </div>

                        {items.length === 0 ? (
                            <div className="rounded-md border border-dashed border-nat-line bg-nat-surface p-4 text-sm text-nat-muted">
                                No trees added yet. You can add specific
                                species and container sizes from the{" "}
                                <span className="font-medium text-nat-green">
                                    Availability List
                                </span>{" "}
                                or{" "}
                                <span className="font-medium text-nat-green">
                                    Trees Directory
                                </span>
                                , or describe your requirements below.
                            </div>
                        ) : (
                            <ul className="divide-y divide-nat-line rounded-md border border-nat-line bg-nat-surface">
                                {items.map((item) => (
                                    <li
                                        key={item.key}
                                        className="flex items-center justify-between gap-3 p-3.5"
                                    >
                                        <div className="min-w-0 flex-1">
                                            <p className="font-serif-display text-base font-medium text-nat-dark truncate">
                                                {item.commonName}
                                            </p>
                                            <p className="text-xs italic text-nat-muted truncate">
                                                {item.botanicalName} ·{" "}
                                                <span className="not-italic font-semibold text-nat-green">
                                                    {item.containerSize}
                                                </span>
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.key,
                                                        item.quantity - 1,
                                                    )
                                                }
                                                className="flex size-8 items-center justify-center rounded-sm border border-nat-line hover:bg-nat-surface-alt"
                                                aria-label={`Decrease quantity for ${item.commonName}`}
                                            >
                                                <Minus className="size-3.5" />
                                            </button>
                                            <input
                                                type="number"
                                                min={1}
                                                value={item.quantity}
                                                onChange={(e) =>
                                                    updateQuantity(
                                                        item.key,
                                                        Math.max(
                                                            1,
                                                            parseInt(
                                                                e.target.value,
                                                                10,
                                                            ) || 1,
                                                        ),
                                                    )
                                                }
                                                className="w-14 h-8 rounded-sm border border-nat-line text-center text-sm font-medium nat-tabular"
                                                aria-label={`Quantity for ${item.commonName}`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.key,
                                                        item.quantity + 1,
                                                    )
                                                }
                                                className="flex size-8 items-center justify-center rounded-sm border border-nat-line hover:bg-nat-surface-alt"
                                                aria-label={`Increase quantity for ${item.commonName}`}
                                            >
                                                <Plus className="size-3.5" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeItem(item.key)
                                                }
                                                className="ml-1 flex size-8 items-center justify-center rounded-sm text-nat-muted hover:text-nat-out"
                                                aria-label={`Remove ${item.commonName}`}
                                            >
                                                <Trash2 className="size-4" />
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    {/* Buyer Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label
                                htmlFor="quote-name"
                                className="block text-sm font-medium text-nat-ink mb-1.5"
                            >
                                Full Name <span className="text-nat-out">*</span>
                            </label>
                            <input
                                id="quote-name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                            />
                            {errors.name && (
                                <p className="mt-1 text-xs text-nat-out">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="quote-company"
                                className="block text-sm font-medium text-nat-ink mb-1.5"
                            >
                                Company / Practice
                            </label>
                            <input
                                id="quote-company"
                                type="text"
                                value={company}
                                onChange={(e) => setCompany(e.target.value)}
                                className="w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="quote-role"
                                className="block text-sm font-medium text-nat-ink mb-1.5"
                            >
                                I&apos;m a
                            </label>
                            <select
                                id="quote-role"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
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
                                htmlFor="quote-phone"
                                className="block text-sm font-medium text-nat-ink mb-1.5"
                            >
                                Phone <span className="text-nat-out">*</span>
                            </label>
                            <input
                                id="quote-phone"
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                            />
                            {errors.phone && (
                                <p className="mt-1 text-xs text-nat-out">
                                    {errors.phone}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="quote-email"
                                className="block text-sm font-medium text-nat-ink mb-1.5"
                            >
                                Email <span className="text-nat-out">*</span>
                            </label>
                            <input
                                id="quote-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                            />
                            {errors.email && (
                                <p className="mt-1 text-xs text-nat-out">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="quote-delivery"
                                className="block text-sm font-medium text-nat-ink mb-1.5"
                            >
                                Delivery Area
                            </label>
                            <input
                                id="quote-delivery"
                                type="text"
                                value={deliveryArea}
                                onChange={(e) => setDeliveryArea(e.target.value)}
                                placeholder="e.g. Cape Town, Paarl, Winelands"
                                className="w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="quote-timeline"
                            className="block text-sm font-medium text-nat-ink mb-1.5"
                        >
                            Project Timeline / Required Delivery Window
                        </label>
                        <input
                            id="quote-timeline"
                            type="text"
                            value={timeline}
                            onChange={(e) => setTimeline(e.target.value)}
                            placeholder="e.g. Within 2 weeks, or Q3 planting phase"
                            className="w-full h-11 rounded-sm border border-nat-line bg-nat-surface px-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="quote-notes"
                            className="block text-sm font-medium text-nat-ink mb-1.5"
                        >
                            Species, Quantities & Site Access Notes
                        </label>
                        <textarea
                            id="quote-notes"
                            rows={3}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Specify additional species, stem girth requirements, or crane offload access..."
                            className="w-full rounded-sm border border-nat-line bg-nat-surface p-3 text-base text-nat-ink focus:border-nat-green focus:outline-none focus:ring-2 focus:ring-nat-green/20"
                        />
                        {errors.notes && (
                            <p className="mt-1 text-xs text-nat-out">
                                {errors.notes}
                            </p>
                        )}
                    </div>

                    {/* Submit Footer */}
                    <div className="border-t border-nat-line pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <p className="text-xs text-nat-muted leading-relaxed">
                            Wholesale responses within{" "}
                            <strong className="text-nat-dark">
                                1 business day
                            </strong>
                            .<br />
                            Direct line:{" "}
                            <a
                                href="tel:0213005883"
                                className="font-semibold text-nat-green hover:underline"
                            >
                                021 300 5883
                            </a>
                        </p>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="nat-btn nat-btn--primary shrink-0 disabled:opacity-60"
                        >
                            {isSubmitting ? "Sending..." : "Submit Quote Request"}
                        </button>
                    </div>
                </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
