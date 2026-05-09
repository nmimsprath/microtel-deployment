import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="nav-logo">
            <div className="nav-logo-icon">MT</div>
            <div className="nav-logo-text">Micro<span>Tel</span></div>
          </Link>
          <p>Your trusted partner for enterprise-grade electronics, telecom infrastructure, and security systems across India since 2005.</p>
        </div>
        <div className="footer-col">
          <h4>Products</h4>
          <Link to="/products?category=CCTV">CCTV Systems</Link>
          <Link to="/products?category=EPABX">EPABX Systems</Link>
          <Link to="/products?category=Intercom">Intercoms</Link>
          <Link to="/products?category=VDP">Video Door Phones</Link>
          <Link to="/products?category=Attendance">Attendance</Link>
          <Link to="/products?category=Barriers">Boom Barriers</Link>
        </div>
        <div className="footer-col">
          <h4>Brands</h4>
          <Link to="/products?company=CP Plus">CP Plus</Link>
          <Link to="/products?company=Hikvision">Hikvision</Link>
          <Link to="/products?company=Panasonic">Panasonic</Link>
          <Link to="/products?company=NEC">NEC</Link>
          <Link to="/products?company=Crystal">Crystal</Link>
          <Link to="/products?company=eSSL">eSSL</Link>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/products">All Products</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Micro Tel Electronics & Telecom. All rights reserved.</p>
        <p>Authorized Dealer & System Integrator</p>
      </div>
    </footer>
  );
}
