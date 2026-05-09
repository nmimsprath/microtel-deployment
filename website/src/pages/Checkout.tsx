import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { items, cartTotal, clearCart } = useCart();
  const { user, addOrder } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  if (items.length === 0) {
    return (
      <div className="animate-in" style={{ padding: '8rem 2rem', textAlign: 'center', minHeight: '80vh' }}>
        <h2>Your bag is empty.</h2>
        <p style={{ color: 'var(--text-secondary)', margin: '1rem 0 2rem' }}>Please add some products before proceeding to checkout.</p>
        <Link to="/products" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="animate-in" style={{ padding: '7rem 2rem 4rem', maxWidth: '1000px', margin: '0 auto', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1.5rem' }}>
        <h1 style={{ fontFamily: 'Space Grotesk', fontSize: '2rem' }}>Checkout</h1>
        <div style={{ fontFamily: 'Space Grotesk', fontSize: '1.5rem', fontWeight: '700' }}>
          ₹{cartTotal.toLocaleString('en-IN')}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '4rem' }}>
        {/* Checkout Steps */}
        <div>
          {/* Step 1: Shipping */}
          <div className={`checkout-step ${step >= 1 ? 'active' : ''}`}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: step >= 1 ? 'var(--text-primary)' : 'var(--text-muted)' }}>1. Shipping Address</h3>
            {step === 1 ? (
              <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <input type="text" className="checkout-input" placeholder="First Name" required />
                  <input type="text" className="checkout-input" placeholder="Last Name" required />
                </div>
                <input type="text" className="checkout-input" placeholder="Street Address" style={{ width: '100%', marginBottom: '1rem' }} required />
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <input type="text" className="checkout-input" placeholder="City" required />
                  <input type="text" className="checkout-input" placeholder="PIN Code" required />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <input type="email" className="checkout-input" placeholder="Email Address" required />
                  <input type="tel" className="checkout-input" placeholder="Phone Number" required />
                </div>
                <button type="submit" className="apple-btn-checkout" style={{ maxWidth: '250px' }}>Continue to Payment</button>
              </form>
            ) : (
              <div style={{ color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
                <p>Address details saved.</p>
                <button onClick={() => setStep(1)} style={{ background: 'none', color: 'var(--accent-light)', textDecoration: 'underline' }}>Edit</button>
              </div>
            )}
          </div>

          {/* Step 2: Payment */}
          <div className={`checkout-step ${step >= 2 ? 'active' : ''}`} style={{ marginTop: '2.5rem', borderTop: '1px solid var(--glass-border)', paddingTop: '2.5rem' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: step >= 2 ? 'var(--text-primary)' : 'var(--text-muted)' }}>2. Payment Method</h3>
            {step === 2 && (
              <div style={{ animation: 'fadeIn 0.4s' }}>
                <div className="payment-method-box">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                    <input type="radio" id="card" name="payment" defaultChecked style={{ width: '20px', height: '20px', accentColor: 'var(--accent)' }} />
                    <label htmlFor="card" style={{ fontWeight: '600' }}>Credit or Debit Card</label>
                  </div>
                  <input type="text" className="checkout-input" placeholder="Card Number" style={{ width: '100%', marginBottom: '1rem' }} />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                    <input type="text" className="checkout-input" placeholder="MM/YY" />
                    <input type="text" className="checkout-input" placeholder="CVV" />
                  </div>
                  <input type="text" className="checkout-input" placeholder="Name on Card" style={{ width: '100%', marginBottom: '2rem' }} />
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', opacity: 0.6 }}>
                    <input type="radio" id="upi" name="payment" disabled style={{ width: '20px', height: '20px' }} />
                    <label htmlFor="upi" style={{ fontWeight: '600' }}>UPI (Google Pay / PhonePe)</label>
                  </div>
                  
                  <button 
                    className="apple-btn-checkout" 
                    onClick={() => {
                      if (!user) {
                        alert("Please sign in to place an order.");
                        navigate('/login');
                        return;
                      }
                      addOrder({ items, total: cartTotal });
                      clearCart();
                      alert("Order successfully placed!");
                      navigate('/orders');
                    }}
                  >
                    Place Order (₹{cartTotal.toLocaleString('en-IN')})
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-lg)', padding: '2rem', height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Order Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1.5rem' }}>
            {items.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '60px', height: '60px', background: 'white', borderRadius: '8px', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={item.image} style={{ maxHeight: '100%' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{item.name}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Qty: {item.quantity}</div>
                </div>
                <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{item.price}</div>
              </div>
            ))}
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            <span>Subtotal</span>
            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--glass-border)', fontWeight: '700', fontSize: '1.2rem' }}>
            <span>Total</span>
            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
