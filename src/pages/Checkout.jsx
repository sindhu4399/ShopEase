import { useState } from 'react';
import { ArrowLeft, ArrowRight, LockKeyhole } from 'lucide-react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { formatPrice } from '../utils/format.js';
import ProductImage from '../components/ProductImage.jsx';
import SeoHead from '../components/SeoHead.jsx';

export default function Checkout() {
  const { cart, cartSubtotal, clearCart, notify } = useStore();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const shipping = cartSubtotal >= 75 ? 0 : 6.95;
  if (!cart.length && !submitting) return <Navigate to="/cart" replace />;

  function placeOrder(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitting(true);
    const formData = new FormData(event.currentTarget);
    const order = { number: `SE-${Date.now().toString().slice(-8)}`, name: formData.get('name'), email: formData.get('email'), total: cartSubtotal + shipping, placedAt: new Date().toISOString() };
    try {
      sessionStorage.setItem('shopease-last-order', JSON.stringify(order));
    } catch {
      notify('We couldn’t save your order details. Please try again.', 'error');
      setSubmitting(false);
      return;
    }
    window.setTimeout(() => {
      navigate('/order-success');
      clearCart();
    }, 450);
  }

  return <><SeoHead title="Demo checkout | ShopEase" description="Complete a simulated ShopEase order. No payment is collected and no real order is created." robots="noindex,nofollow" /><div className="checkout-page"><header className="checkout-header"><Link className="brand" to="/"><span className="brand-mark">s<span>.</span></span><span className="brand-name">shop<span>ease</span></span></Link><span><LockKeyhole size={15} /> Demo checkout · No payment</span></header><div className="checkout-shell"><Link className="back-link" to="/cart"><ArrowLeft size={15} /> Back to your bag</Link><div className="checkout-layout"><form className="checkout-form" onSubmit={placeOrder}><span className="eyebrow">Just a couple of details</span><h1>Make it <em>yours.</em></h1><section className="form-section"><h2><span>1</span> Where should we send it?</h2><label>Full name<input name="name" autoComplete="name" placeholder="Your name" required minLength="2" /></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label><label>Street address<input name="address" autoComplete="street-address" placeholder="123 Good Things Lane" required /></label><div className="form-row"><label>City<input name="city" autoComplete="address-level2" placeholder="City" required /></label><label>ZIP code<input name="zip" autoComplete="postal-code" placeholder="ZIP code" required pattern="[A-Za-z0-9]{3,10}|[A-Za-z0-9]{3,5}(-| )[A-Za-z0-9]{2,5}" title="Enter a valid ZIP or postal code" /></label></div><label>Country<select name="country" autoComplete="country-name" defaultValue="" required><option value="" disabled>Choose your country</option><option>United States</option><option>Canada</option><option>United Kingdom</option><option>Australia</option><option>India</option></select></label></section><section className="form-section payment-section"><h2><span>2</span> Payment</h2><div className="demo-payment"><LockKeyhole size={18} /><div><strong>This is a demo checkout</strong><p>No payment details needed. Place your test order; no charge will be made.</p></div><span className="demo-pill">DEMO</span></div></section><button className="button button-dark place-order" type="submit" disabled={submitting}>{submitting ? 'Placing your order…' : <>Place demo order · {formatPrice(cartSubtotal + shipping)} <ArrowRight size={17} /></>}</button><p className="checkout-terms">Demo only. No real order is created or payment collected.</p></form><aside className="checkout-summary"><h2>Your good things <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span></h2>{cart.map((item) => <div className="checkout-product" key={item.id}><div className="checkout-product-image"><ProductImage src={item.image} alt={item.title} loading="lazy" /><span>{item.quantity}</span></div><span>{item.title}</span><strong>{formatPrice(item.price * item.quantity)}</strong></div>)}<div className="summary-row"><span>Subtotal</span><span>{formatPrice(cartSubtotal)}</span></div><div className="summary-row"><span>Simulated shipping</span><span>{shipping ? formatPrice(shipping) : 'On us'}</span></div><div className="summary-total"><strong>Total</strong><strong>{formatPrice(cartSubtotal + shipping)}</strong></div><div className="checkout-reassurance">Demo pricing · No shipping or returns are fulfilled</div></aside></div></div><footer className="checkout-footer">ShopEase demo store · Your information stays in this browser.</footer></div></>;
}
