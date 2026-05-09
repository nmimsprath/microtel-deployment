import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Orders() {
  const { user, orders } = useAuth();

  if (!user) {
    return (
      <div className="animate-in page-header" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h2>Please Sign In</h2>
        <p>You need to be logged in to view your orders.</p>
        <div style={{ marginTop: '2rem' }}>
          <Link to="/login" className="btn-primary">Sign In</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in">
      <div className="page-header">
        <h1>My Orders</h1>
        <p>Track and view your recent purchases.</p>
      </div>

      <div className="section" style={{ maxWidth: '900px', margin: '0 auto' }}>
        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--glass)', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ marginBottom: '1rem' }}>No orders yet</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>When you place an order, it will appear here.</p>
            <Link to="/products" className="btn-secondary">Explore Catalog</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {orders.map(order => (
              <div key={order.id} style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>Order ID</span>
                    <span style={{ fontWeight: '700', fontFamily: 'monospace', fontSize: '1.1rem' }}>{order.id}</span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>Date</span>
                    <span style={{ fontWeight: '500' }}>{order.date}</span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>Total Amount</span>
                    <span style={{ fontWeight: '700' }}>₹{order.total.toLocaleString('en-IN')}</span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>Status</span>
                    <span style={{ 
                      background: 'rgba(108, 92, 231, 0.2)', color: '#a29bfe', 
                      padding: '4px 10px', borderRadius: '50px', fontSize: '0.8rem', fontWeight: '600' 
                    }}>
                      {order.status}
                    </span>
                  </div>
                </div>
                <div style={{ padding: '2rem' }}>
                  {order.items.map((item, index) => (
                    <div key={index} style={{ display: 'flex', gap: '1.5rem', marginBottom: index !== order.items.length - 1 ? '1.5rem' : 0, borderBottom: index !== order.items.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', paddingBottom: index !== order.items.length - 1 ? '1.5rem' : 0 }}>
                      <div style={{ width: '80px', height: '80px', background: 'white', borderRadius: '8px', padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <img src={item.image} alt={item.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                      </div>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>{item.name}</h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{item.company}</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Qty: {item.quantity}</span>
                          <span style={{ fontWeight: '600' }}>{item.price}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
