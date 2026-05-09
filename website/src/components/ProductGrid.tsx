import React, { useEffect, useState } from 'react';
import productsData from '../data/products.json';

interface Product {
  id: string;
  category: string;
  company: string;
  name: string;
  imageUrl: string;
  estimatedPrice: string;
  description: string;
  keyFeatures: string[];
}

export const ProductGrid: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(productsData);
  }, []);

  return (
    <div className="bento-grid">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <div className="product-image-container">
            <img 
              src={product.imageUrl} 
              alt={`${product.name} by ${product.company}`} 
              className="product-image"
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://placehold.co/800x600/1e1e1e/EAEAEA.webp?text=${encodeURIComponent('Asset Missing\\n'+product.name)}`;
              }}
            />
            <div className="price-tag">
              {product.estimatedPrice}
            </div>
          </div>
          
          <div className="product-header">
            <span className="product-category">{product.category}</span>
            <span className="product-company">{product.company.toUpperCase()}</span>
          </div>
          
          <h3 className="product-name">{product.name}</h3>
          <p className="product-description">{product.description}</p>
          
          <div className="features-list">
            <h4>Key Specifications</h4>
            <ul>
              {product.keyFeatures.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};
