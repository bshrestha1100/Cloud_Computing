import { useCart } from '../context/CartContext';
import { useOrders } from '../hooks/useOrders';

const Cart = ({ isOpen, onClose, onOrderPlaced }) => {
    const { items, removeItem, updateQuantity, clearCart, totalPrice, loading } = useCart();
    const { placeOrder, loading: orderLoading } = useOrders();

    const handleCheckout = async () => {
        try {
            const res = await placeOrder();
            alert(res.message || '🎉 Order placed successfully!');
            onClose();
            if (onOrderPlaced) onOrderPlaced();
        } catch (err) {
            alert(`❌ Checkout failed: ${err.message}`);
        }
    };

    return (
        <>
            <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
            <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
                <div className="cart-header">
                    <h2>🛍️ Your Cart</h2>
                    <button className="cart-close" onClick={onClose}>✕</button>
                </div>

                {loading && items.length === 0 ? (
                    <div className="cart-empty">
                        <div className="loading-spinner" />
                        <p>Loading cart...</p>
                    </div>
                ) : items.length === 0 ? (
                    <div className="cart-empty">
                        <div className="cart-empty-icon">🛒</div>
                        <p>Your cart is empty</p>
                        <span>Add some fresh products!</span>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {items.map((item) => (
                                <div key={item.product_id} className="cart-item">
                                    <div className="cart-item-emoji">{item.emoji}</div>
                                    <div className="cart-item-info">
                                        <p className="cart-item-name">{item.name}</p>
                                        <p className="cart-item-price">${item.price.toFixed(2)} {item.unit}</p>
                                    </div>
                                    <div className="cart-item-controls">
                                        <button className="qty-btn" onClick={() => updateQuantity(item.product_id, item.quantity - 1)}>−</button>
                                        <span className="qty-value">{item.quantity}</span>
                                        <button className="qty-btn" onClick={() => updateQuantity(item.product_id, item.quantity + 1)}>+</button>
                                    </div>
                                    <div className="cart-item-subtotal">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </div>
                                    <button className="cart-item-remove" onClick={() => removeItem(item.product_id)}>🗑️</button>
                                </div>
                            ))}
                        </div>

                        <div className="cart-footer">
                            <div className="cart-summary">
                                <div className="cart-summary-row">
                                    <span>Subtotal</span>
                                    <span>${totalPrice.toFixed(2)}</span>
                                </div>
                                <div className="cart-summary-row">
                                    <span>Delivery</span>
                                    <span className="free-delivery">FREE</span>
                                </div>
                                <div className="cart-summary-row total">
                                    <span>Total</span>
                                    <span>${totalPrice.toFixed(2)}</span>
                                </div>
                            </div>
                            <button
                                className="checkout-btn"
                                onClick={handleCheckout}
                                disabled={orderLoading}
                            >
                                {orderLoading ? 'Placing order...' : `Checkout · $${totalPrice.toFixed(2)}`}
                            </button>
                            <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
                        </div>
                    </>
                )}
            </div>
        </>
    );
};

export default Cart;
