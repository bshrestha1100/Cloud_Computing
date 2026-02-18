import { useCart } from '../context/CartContext';

const Header = ({ searchQuery, onSearchChange, onCartToggle, onOrdersToggle }) => {
    const { totalItems } = useCart();

    return (
        <header className="header">
            <div className="header-inner">
                <div className="logo">
                    <span className="logo-icon">🛒</span>
                    <div>
                        <span className="logo-title">FreshMart</span>
                        <span className="logo-sub">Premium Groceries</span>
                    </div>
                </div>

                <div className="search-bar">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search for products..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="search-input"
                    />
                    {searchQuery && (
                        <button className="search-clear" onClick={() => onSearchChange('')}>✕</button>
                    )}
                </div>

                <div className="header-actions">
                    <button className="orders-btn" onClick={onOrdersToggle}>
                        <span>📋</span>
                        <span className="cart-label">Orders</span>
                    </button>
                    <button className="cart-btn" onClick={onCartToggle}>
                        <span className="cart-icon">🛍️</span>
                        <span className="cart-label">Cart</span>
                        {totalItems > 0 && (
                            <span className="cart-badge">{totalItems}</span>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
