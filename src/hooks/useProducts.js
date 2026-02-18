import { useState, useEffect, useCallback } from 'react';
import { products as localProducts } from '../data/products';

export const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProducts = useCallback(async (filters = {}) => {
        setLoading(true);
        setError(null);
        try {
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 300));
            
            let filtered = [...localProducts];
            
            if (filters.category && filters.category !== 'all') {
                filtered = filtered.filter(p => p.category === filters.category);
            }
            
            if (filters.search) {
                const query = filters.search.toLowerCase();
                filtered = filtered.filter(p => 
                    p.name.toLowerCase().includes(query) || 
                    p.category.toLowerCase().includes(query)
                );
            }

            setProducts(filtered);
        } catch (err) {
            setError('Failed to load products');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    return { products, loading, error, fetchProducts };
};
