import { ShoppingCart, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { cartCount } = useCart();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          {/* Placeholder logo - can be replaced with actual image */}
          <div style={{ width: 40, height: 40, backgroundColor: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 'bold' }}>
            MPG
          </div>
          <h1 className="header-title">MPG Uniformes</h1>
        </Link>
        <nav className="nav-links">
          <Link to="/cart" className="nav-link">
            <div className="cart-icon-wrapper">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </div>
            <span className="cart-text">Carrito</span>
          </Link>
          <Link to="/admin" className="nav-link" aria-label="Admin Login">
            <LogIn size={20} />
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
