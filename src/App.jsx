import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import OrderHistory from './components/OrderHistory';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [cartOpen, setCartOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);

  return (
    <CartProvider>
      <div className="app">
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onCartToggle={() => setCartOpen(true)}
          onOrdersToggle={() => setOrdersOpen(true)}
        />
        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <main className="main-content">
          <div className="hero">
            <div className="hero-text">
              <h1>Fresh Groceries,<br /><span className="hero-highlight">Delivered Fast</span></h1>
              <p>Shop from our wide selection of fresh produce, dairy, bakery & more</p>
            </div>
            <div className="hero-badges">
              <div className="badge">🚚 Free Delivery</div>
              <div className="badge">🌿 100% Fresh</div>
              <div className="badge">⚡ Same Day</div>
              <div className="badge api-badge">⚙️ API Powered</div>
            </div>
          </div>
          <ProductGrid searchQuery={searchQuery} activeCategory={activeCategory} />
        </main>
        <Cart
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          onOrderPlaced={() => setOrdersOpen(true)}
        />
        <OrderHistory isOpen={ordersOpen} onClose={() => setOrdersOpen(false)} />
        <footer className="footer">
          <p>© 2026 FreshMart · Premium Groceries · Powered by Node.js + SQLite · Made with ❤️</p>
        </footer>
      </div>
    </CartProvider>
  );
}

export default App;
