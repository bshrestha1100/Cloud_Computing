import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import client from '../api/client';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const [items, setItems] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);
    const [loading, setLoading] = useState(false);

    const refreshCart = useCallback(async () => {
        try {
            const res = await client.get('/cart');
            setItems(res.data);
            setTotalPrice(res.total);
        } catch (err) {
            console.error('Failed to load cart:', err.message);
        }
    }, []);

    useEffect(() => {
        refreshCart();
    }, [refreshCart]);

    const addItem = async (product) => {
        setLoading(true);
        try {
            const res = await client.post('/cart', { productId: product.id, quantity: 1 });
            setItems(res.data);
            const total = res.data.reduce((sum, i) => sum + i.price * i.quantity, 0);
            setTotalPrice(parseFloat(total.toFixed(2)));
        } catch (err) {
            console.error('Failed to add item:', err.message);
        } finally {
            setLoading(false);
        }
    };

    const removeItem = async (productId) => {
        try {
            await client.delete(`/cart/${productId}`);
            await refreshCart();
        } catch (err) {
            console.error('Failed to remove item:', err.message);
        }
    };

    const updateQuantity = async (productId, quantity) => {
        try {
            await client.put(`/cart/${productId}`, { quantity });
            await refreshCart();
        } catch (err) {
            console.error('Failed to update quantity:', err.message);
        }
    };

    const clearCart = async () => {
        try {
            await client.delete('/cart');
            setItems([]);
            setTotalPrice(0);
        } catch (err) {
            console.error('Failed to clear cart:', err.message);
        }
    };

    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

    return (
        <CartContext.Provider value={{
            items, totalItems, totalPrice, loading,
            addItem, removeItem, updateQuantity, clearCart, refreshCart,
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
};
