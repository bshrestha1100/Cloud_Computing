import { useEffect } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from './ProductCard';

const ProductGrid = ({ searchQuery, activeCategory }) => {
    const { products, loading, error, fetchProducts } = useProducts();

    useEffect(() => {
        fetchProducts({ category: activeCategory, search: searchQuery });
    }, [activeCategory, searchQuery, fetchProducts]);

    if (loading) {
        return (
            <div className="loading-state">
                <div className="loading-spinner" />
                <p>Loading products...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="empty-state">
                <div className="empty-icon">⚠️</div>
                <h3>Failed to load products</h3>
                <p>{error}</p>
                <p style={{ fontSize: '13px', marginTop: '8px', opacity: 0.6 }}>
                    Make sure the backend server is running on port 5000
                </p>
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <h3>No products found</h3>
                <p>Try a different search term or category</p>
            </div>
        );
    }

    return (
        <div className="product-grid-wrapper">
            <p className="results-count">{products.length} product{products.length !== 1 ? 's' : ''} found</p>
            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ProductGrid;
