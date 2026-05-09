import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const { toggleCart, itemCount } = useCart();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  const isActive = (path: string) => location.pathname === path ? 'active' : '';

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link to="/" className="nav-logo">
            <div className="nav-logo-icon">MT</div>
            <div className="nav-logo-text">Micro<span>Tel</span></div>
          </Link>
          <div className="nav-links">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/products" className={isActive('/products')}>Products</Link>
            <Link to="/about" className={isActive('/about')}>About</Link>
            <Link to="/contact" className={isActive('/contact')}>Contact</Link>
            
            {user ? (
              <div style={{ position: 'relative' }}>
                <button 
                  style={{ background: 'none', border: 'none', color: 'var(--text-primary)', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                >
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>
                    {user.name.charAt(0)}
                  </div>
                  {user.name}
                </button>
                {userMenuOpen && (
                  <div className="user-dropdown">
                    <div style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', color: 'var(--text-muted)', borderBottom: '1px solid var(--glass-border)', marginBottom: '0.25rem' }}>
                      {user.email}
                    </div>
                    <Link to="/orders" className="user-dropdown-item" onClick={() => setUserMenuOpen(false)} style={{ display: 'block', textDecoration: 'none' }}>My Orders</Link>
                    <button className="user-dropdown-item logout" onClick={() => { logout(); setUserMenuOpen(false); }}>Sign Out</button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className={isActive('/login')} style={{ fontWeight: '600' }}>Sign In</Link>
            )}

            <button className="nav-cart-btn" onClick={toggleCart}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '20px', height: '20px' }}>
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
            </button>
          </div>
          <div className="mobile-nav-actions">
            <button className="nav-cart-btn mobile-only" onClick={toggleCart}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '20px', height: '20px' }}>
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
            </button>
            <button className="mobile-toggle" onClick={() => setMobileOpen(true)}>☰</button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-nav">
          <button className="mobile-nav-close" onClick={() => setMobileOpen(false)}>✕</button>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/contact" className="btn-primary">Get Quote</Link>
        </div>
      )}
    </>
  );
}
