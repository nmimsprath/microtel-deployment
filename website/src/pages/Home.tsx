import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const featuredProducts = products.slice(0, 6); // Grab some mixed featured products

  return (
    <div className="animate-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge delay-1 animate-in">
              <div className="hero-badge-dot"></div>
              Authorized System Integrator
            </div>
            <h1 className="delay-2 animate-in">
              Next-Gen <em>Security & Telecom</em> Solutions for Enterprise.
            </h1>
            <p className="hero-desc delay-3 animate-in">
              Micro Tel delivers cutting-edge CCTV, EPABX, Video Door Phones, and Biometric systems. We partner with global leaders like CP Plus, Hikvision, and Panasonic to secure your infrastructure.
            </p>
            <div className="hero-actions delay-3 animate-in">
              <Link to="/products" className="btn-primary">Explore Catalog</Link>
              <Link to="/contact" className="btn-secondary">Request Consultation</Link>
            </div>

            <div className="hero-stats delay-3 animate-in">
              <div className="hero-stat">
                <h3>18+</h3>
                <p>Years Exp.</p>
              </div>
              <div className="hero-stat">
                <h3>500+</h3>
                <p>Clients</p>
              </div>
              <div className="hero-stat">
                <h3>6</h3>
                <p>Global Brands</p>
              </div>
            </div>
          </div>
          
          <div className="hero-visual delay-2 animate-in">
            <div className="hero-card">
              <img src="/assets/Hikvision/CCTV - Turbo HD Kits/image.png" alt="Hikvision CCTV" />
              <h4>Advanced Surveillance</h4>
              <p>AI-powered 5MP Turbo HD Systems</p>
            </div>
            <div className="hero-card">
              <img src="/assets/NEC/EPABX - SL2100/image.png" alt="NEC EPABX" />
              <h4>Enterprise Telecom</h4>
              <p>Scalable IP-PBX Infrastructure</p>
            </div>
            <div className="hero-card">
              <img src="/assets/eSSL/Attendance - X990 Pro/image.png" alt="Biometrics" />
              <h4>Access Control</h4>
              <p>MinMoe Face & Fingerprint Tech</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Strip */}
      <div className="brands-strip">
        <div className="brands-inner">
          <span className="brand-item">CP PLUS</span>
          <span className="brand-item">HIKVISION</span>
          <span className="brand-item">PANASONIC</span>
          <span className="brand-item">NEC</span>
          <span className="brand-item">CRYSTAL</span>
          <span className="brand-item">eSSL</span>
        </div>
      </div>

      {/* Featured Products */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">Our Catalog</div>
          <h2 className="section-title">Featured Solutions</h2>
          <p className="section-desc">Explore our top-tier security and communication systems designed for modern infrastructure.</p>
        </div>
        <div className="product-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/products" className="btn-secondary">View All Products</Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)' }}>
        <div className="section-header">
          <div className="section-label">The Micro Tel Advantage</div>
          <h2 className="section-title">Why Partner With Us?</h2>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Authorized Dealer</h3>
            <p>Direct partnerships with top brands ensure 100% genuine products and priority OEM support for all installations.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Turnkey Integration</h3>
            <p>From site survey and cabling to configuration and training, we handle the complete end-to-end deployment.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔧</div>
            <h3>AMC & Support</h3>
            <p>Comprehensive Annual Maintenance Contracts (AMC) to keep your critical security and telecom systems running 24/7.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
