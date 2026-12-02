import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";
import { toast } from "sonner";

export interface QuoteItem {
    key: string;
    treeId: number;
    commonName: string;
    botanicalName: string;
    slug: string;
    containerSize: string;
    quantity: number;
    imageUrl?: string;
}

interface QuoteBasketContextValue {
    items: QuoteItem[];
    totalCount: number;
    isOpen: boolean;
    openQuoteDrawer: () => void;
    closeQuoteDrawer: () => void;
    addItem: (item: Omit<QuoteItem, "key">) => void;
    updateQuantity: (key: string, quantity: number) => void;
    removeItem: (key: string) => void;
    clearBasket: () => void;
}

const STORAGE_KEY = "primetrees_quote_basket_v1";

const QuoteBasketContext = createContext<QuoteBasketContextValue | null>(null);

export function QuoteBasketProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [items, setItems] = useState<QuoteItem[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (typeof window === "undefined") {
            return;
        }
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) {
                    setItems(parsed);
                }
            }
        } catch {
            // ignore storage errors
        }
    }, []);

    useEffect(() => {
        if (typeof window === "undefined") {
            return;
        }
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch {
            // ignore storage errors
        }
    }, [items]);

    const openQuoteDrawer = useCallback(() => {
        setIsOpen(true);
    }, []);
    const closeQuoteDrawer = useCallback(() => setIsOpen(false), []);

    const addItem = useCallback((item: Omit<QuoteItem, "key">) => {
        const key = `${item.treeId}-${item.containerSize}`;
        setItems((prev) => {
            const existing = prev.find((i) => i.key === key);
            if (existing) {
                return prev.map((i) =>
                    i.key === key
                        ? { ...i, quantity: i.quantity + item.quantity }
                        : i,
                );
            }
            return [...prev, { ...item, key }];
        });
        toast.success(
            `Added ${item.commonName} (${item.containerSize}) to quote basket`,
            {
                description:
                    "Click Request a quote in the header to review and send.",
            },
        );
    }, []);

    const removeItem = useCallback(
        (key: string) => {
            const removed = items.find((i) => i.key === key);
            setItems((prev) => prev.filter((i) => i.key !== key));
            if (removed) {
                toast.info(
                    `Removed ${removed.commonName} (${removed.containerSize}) from quote basket`,
                );
            }
        },
        [items],
    );

    const updateQuantity = useCallback(
        (key: string, quantity: number) => {
            if (quantity <= 0) {
                removeItem(key);
                return;
            }
            setItems((prev) =>
                prev.map((i) => (i.key === key ? { ...i, quantity } : i)),
            );
        },
        [removeItem],
    );

    const clearBasket = useCallback(() => {
        setItems([]);
    }, []);

    const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <QuoteBasketContext.Provider
            value={{
                items,
                totalCount,
                isOpen,
                openQuoteDrawer,
                closeQuoteDrawer,
                addItem,
                updateQuantity,
                removeItem,
                clearBasket,
            }}
        >
            {children}
        </QuoteBasketContext.Provider>
    );
}

export function useQuoteBasket(): QuoteBasketContextValue {
    const ctx = useContext(QuoteBasketContext);
    if (!ctx) {
        return {
            items: [],
            totalCount: 0,
            isOpen: false,
            openQuoteDrawer: () => {},
            closeQuoteDrawer: () => {},
            addItem: () => {},
            updateQuantity: () => {},
            removeItem: () => {},
            clearBasket: () => {},
        };
    }
    return ctx;
}
