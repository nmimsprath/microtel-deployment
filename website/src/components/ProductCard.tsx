import { Link } from 'react-router-dom';
import type { Product } from '../data/products';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/product/${product.slug}`} className="product-card">
      <div className="product-card-badge">{product.category}</div>
      <div className="product-card-image">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="product-card-body">
        <div className="product-card-company">{product.company}</div>
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-desc">{product.description}</p>
        <div className="product-card-footer">
          <span className="product-card-price">{product.price}</span>
          <span className="product-card-link">View Details →</span>
        </div>
      </div>
    </Link>
  );
}
