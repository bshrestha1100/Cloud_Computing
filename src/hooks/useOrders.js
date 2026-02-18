import { useState, useCallback } from 'react';
import client from '../api/client';

export const useOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchOrders = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await client.get('/orders');
            setOrders(res.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    const placeOrder = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await client.post('/orders');
            await fetchOrders();
            return res;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, [fetchOrders]);

    return { orders, loading, error, fetchOrders, placeOrder };
};
