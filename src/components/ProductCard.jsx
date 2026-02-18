import { useState } from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addItem, items } = useCart();
    const [added, setAdded] = useState(false);

    const cartItem = items.find(i => i.id === product.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    const handleAdd = () => {
        if (!product.inStock) return;
        addItem(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 600);
    };

    return (
        <div className={`product-card ${!product.inStock ? 'out-of-stock' : ''}`}>
            {!product.inStock && <div className="out-badge">Out of Stock</div>}
            {quantity > 0 && <div className="qty-badge">{quantity} in cart</div>}

            <div className="product-emoji">{product.emoji}</div>

            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-unit">{product.unit}</p>
                <div className="product-rating">
                    {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
                    <span className="rating-num">{product.rating}</span>
                </div>
            </div>

            <div className="product-footer">
                <span className="product-price">${product.price.toFixed(2)}</span>
                <button
                    className={`add-btn ${added ? 'added' : ''} ${!product.inStock ? 'disabled' : ''}`}
                    onClick={handleAdd}
                    disabled={!product.inStock}
                >
                    {added ? '✓ Added!' : product.inStock ? '+ Add' : 'Unavailable'}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
