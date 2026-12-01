import { ArrowRight, Check } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import SeoHead from '../components/SeoHead.jsx';

export default function OrderSuccess() {
  let order = null;
  try {
    const storedOrder = JSON.parse(sessionStorage.getItem('shopease-last-order') || 'null');
    if (
      storedOrder &&
      typeof storedOrder.name === 'string' &&
      typeof storedOrder.email === 'string' &&
      typeof storedOrder.number === 'string' &&
      Number.isFinite(storedOrder.total) &&
      storedOrder.total >= 0
    ) {
      order = storedOrder;
    }
  } catch {
    order = null;
  }
  if (!order) return <Navigate to="/" replace />;
  return <><SeoHead title="Order confirmed | ShopEase" description="Your ShopEase demo order is confirmed. No payment has been collected." robots="noindex,nofollow" /><section className="success-page"><div className="success-card"><span className="success-check"><Check size={32} /></span><span className="eyebrow">A very good choice</span><h1>It's <em>officially</em><br />a good day.</h1><p>Thanks, {order.name.split(' ')[0]}. Your demo order is all wrapped up. We haven’t charged you a thing.</p><div className="order-details"><span>Demo order</span><strong>{order.number}</strong><span>Email provided</span><strong>{order.email}</strong><span>Order total</span><strong>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(order.total)}</strong></div><Link to="/shop" className="button button-dark">Find another good thing <ArrowRight size={17} /></Link><Link to="/" className="success-home">Back to the good shop</Link></div><span className="success-decoration decoration-left">✳</span><span className="success-decoration decoration-right">✦</span></section></>;
}
