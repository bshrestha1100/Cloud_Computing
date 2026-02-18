import { useState, useCallback } from 'react';

export const useOrders = () => {
    const [orders, setOrders] = useState(() => {
        const saved = localStorage.getItem('grocery_orders');
        return saved ? JSON.parse(saved) : [];
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchOrders = useCallback(async () => {
        setLoading(true);
        try {
            const saved = localStorage.getItem('grocery_orders');
            setOrders(saved ? JSON.parse(saved) : []);
        } finally {
            setLoading(false);
        }
    }, []);

    const placeOrder = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            // In a real app, we'd get the actual cart items here
            // For this mock, we just create a dummy order
            const newOrder = {
                id: Date.now(),
                date: new Date().toISOString(),
                status: 'Completed',
                total: 25.00 // Mock total
            };

            const updatedOrders = [newOrder, ...orders];
            setOrders(updatedOrders);
            localStorage.setItem('grocery_orders', JSON.stringify(updatedOrders));

            return { success: true };
        } catch (err) {
            setError('Failed to place order');
            throw err;
        } finally {
            setLoading(false);
        }
    }, [orders]);

    return { orders, loading, error, fetchOrders, placeOrder };
};
