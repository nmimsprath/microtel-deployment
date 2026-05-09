import { useParams, Link, Navigate, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = products.find(p => p.slug === slug);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="animate-in">
      <div className="product-detail">
        <Link to="/products" className="pd-back">← Back to Catalog</Link>
        
        <div className="pd-grid">
          <div className="pd-image">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="pd-info">
            <div className="pd-company">{product.company} • {product.category}</div>
            <h1 className="pd-name">{product.name}</h1>
            <div className="pd-price">{product.price}</div>
            <p className="pd-desc">{product.description}</p>
            
            <div className="pd-ideal">
              <strong>Ideal For:</strong> {product.idealFor}
            </div>

            <div className="pd-specs" style={{ marginTop: '2rem' }}>
              <h3>Technical Specifications</h3>
              <ul>
                {product.specs.map((spec, i) => (
                  <li key={i}>{spec}</li>
                ))}
              </ul>
            </div>

            <div className="pd-cta">
              <button 
                className="apple-btn-buy" 
                onClick={() => { 
                  addToCart(product); 
                  navigate('/checkout'); 
                }}
              >
                Buy Now
              </button>
              <button 
                className="apple-btn-add" 
                onClick={() => addToCart(product)}
              >
                Add to Bag
              </button>
            </div>
            <div style={{ marginTop: '1.5rem' }}>
              <Link to={`/contact?inquiry=${encodeURIComponent(product.name)}`} style={{ color: 'var(--accent-light)', fontSize: '0.9rem', textDecoration: 'underline' }}>
                Or request a bulk enterprise quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
