import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { items, isCartOpen, toggleCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  return (
    <>
      <div className="apple-cart-backdrop" onClick={toggleCart}></div>
      <div className="apple-cart">
        <div className="apple-cart-header">
          <h2>Your Bag</h2>
          <button className="apple-cart-close" onClick={toggleCart}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="apple-cart-empty">
            <p>Your bag is empty.</p>
            <button className="btn-secondary" onClick={toggleCart}>Continue Shopping</button>
          </div>
        ) : (
          <div className="apple-cart-content">
            <div className="apple-cart-items">
              {items.map(item => (
                <div key={item.id} className="apple-cart-item">
                  <div className="cart-item-img">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>{item.company}</p>
                    <div className="cart-item-controls">
                      <div className="quantity-control">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <span className="cart-item-price">{item.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="apple-cart-footer">
              <div className="apple-cart-total">
                <span>Subtotal</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <p className="apple-cart-shipping">Shipping and taxes calculated at checkout.</p>
              <button 
                className="apple-btn-checkout" 
                onClick={() => {
                  toggleCart();
                  navigate('/checkout');
                }}
              >
                Check Out
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
