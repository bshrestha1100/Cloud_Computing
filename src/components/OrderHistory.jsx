import { useEffect } from 'react';
import { useOrders } from '../hooks/useOrders';

const OrderHistory = ({ isOpen, onClose }) => {
    const { orders, loading, error, fetchOrders } = useOrders();

    useEffect(() => {
        if (isOpen) fetchOrders();
    }, [isOpen, fetchOrders]);

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric',
            hour: '2-digit', minute: '2-digit',
        });
    };

    return (
        <>
            <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
            <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
                <div className="cart-header">
                    <h2>📋 Order History</h2>
                    <button className="cart-close" onClick={onClose}>✕</button>
                </div>

                {loading && (
                    <div className="cart-empty">
                        <div className="loading-spinner" />
                        <p>Loading orders...</p>
                    </div>
                )}

                {error && (
                    <div className="cart-empty">
                        <div className="empty-icon">⚠️</div>
                        <p>Failed to load orders</p>
                        <span>{error}</span>
                    </div>
                )}

                {!loading && !error && orders.length === 0 && (
                    <div className="cart-empty">
                        <div className="cart-empty-icon">📦</div>
                        <p>No orders yet</p>
                        <span>Place your first order!</span>
                    </div>
                )}

                {!loading && !error && orders.length > 0 && (
                    <div className="cart-items">
                        {orders.map((order) => (
                            <div key={order.id} className="order-card">
                                <div className="order-header">
                                    <div>
                                        <p className="order-id">#{order.id.slice(0, 8).toUpperCase()}</p>
                                        <p className="order-date">{formatDate(order.created_at)}</p>
                                    </div>
                                    <div className="order-right">
                                        <span className={`order-status ${order.status}`}>{order.status}</span>
                                        <span className="order-total">${order.total.toFixed(2)}</span>
                                    </div>
                                </div>
                                <div className="order-items-list">
                                    {order.items.map((item) => (
                                        <div key={item.id} className="order-item-row">
                                            <span>{item.product_emoji} {item.product_name}</span>
                                            <span className="order-item-qty">×{item.quantity} · ${(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default OrderHistory;
