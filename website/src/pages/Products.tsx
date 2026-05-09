import { products, categories, companies } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useSearchParams } from 'react-router-dom';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';
  const activeCompany = searchParams.get('company') || 'All';

  const setCategory = (c: string) => {
    const params = new URLSearchParams(searchParams);
    if (c === 'All') params.delete('category');
    else params.set('category', c);
    setSearchParams(params);
  };

  const setCompany = (c: string) => {
    const params = new URLSearchParams(searchParams);
    if (c === 'All') params.delete('company');
    else params.set('company', c);
    setSearchParams(params);
  };

  const filteredProducts = products.filter(p => {
    const matchCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchCompany = activeCompany === 'All' || p.company === activeCompany;
    return matchCategory && matchCompany;
  });

  return (
    <div className="animate-in">
      <div className="page-header">
        <h1>Product Catalog</h1>
        <p>Explore our complete range of enterprise security and telecom equipment.</p>
      </div>

      <div className="section">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
          <div>
            <div className="section-label" style={{ textAlign: 'center' }}>Filter by Category</div>
            <div className="filters">
              {categories.map(c => (
                <button 
                  key={c} 
                  className={`filter-btn ${activeCategory === c ? 'active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="section-label" style={{ textAlign: 'center' }}>Filter by Brand</div>
            <div className="filters">
              {companies.map(c => (
                <button 
                  key={c} 
                  className={`filter-btn ${activeCompany === c ? 'active' : ''}`}
                  onClick={() => setCompany(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
            <h3>No products found matching these filters.</h3>
            <button className="btn-secondary" style={{ marginTop: '1rem' }} onClick={() => setSearchParams(new URLSearchParams())}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
