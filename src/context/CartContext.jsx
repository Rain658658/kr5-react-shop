import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'kr5-cart';

function loadCart() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function CartProvider({ children }) {
    const [cart, setCart] = useState(loadCart);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product) => {
        setCart((prev) => {
            const index = prev.findIndex(
                (item) => String(item.article) === String(product.article)
            );

            if (index !== -1) {
                const copy = [...prev];
                copy[index] = {
                    ...copy[index],
                    quantity: copy[index].quantity + 1,
                };
                return copy;
            }

            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (article) => {
        setCart((prev) =>
            prev.filter((item) => String(item.article) !== String(article))
        );
    };

    const clearCart = () => setCart([]);

    const totalCount = useMemo(
        () => cart.reduce((sum, item) => sum + item.quantity, 0),
        [cart]
    );

    const totalPrice = useMemo(
        () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
        [cart]
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                clearCart,
                totalCount,
                totalPrice,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error('useCart должен использоваться внутри CartProvider');
    }

    return context;
}