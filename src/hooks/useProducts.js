import { useState, useEffect, useCallback } from 'react';
import client from '../api/client';

export const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProducts = useCallback(async (filters = {}) => {
        setLoading(true);
        setError(null);
        try {
            const params = new URLSearchParams();
            if (filters.category && filters.category !== 'all') params.set('category', filters.category);
            if (filters.search) params.set('search', filters.search);

            const res = await client.get(`/products?${params.toString()}`);
            setProducts(res.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    return { products, loading, error, fetchProducts };
};
