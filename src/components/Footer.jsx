import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div className="footer-brand">
          <Link className="brand footer-logo" to="/"><span className="brand-mark">s<span>.</span></span><span className="brand-name">shop<span>ease</span></span></Link>
          <p>Good things, thoughtfully found.<br />A little more joy in your everyday.<br />A portfolio demo, not a live store.</p>
        </div>
        <div className="footer-column"><h3>Explore</h3><Link to="/shop">Shop all</Link><Link to="/shop?category=jewelery">Jewelry</Link><Link to="/shop?category=electronics">Tech & home</Link><Link to="/wishlist">Your wishlist</Link></div>
        <div className="footer-column"><h3>Demo information</h3><span>No live support or shipping</span><span>No real orders or returns</span><Link to="/cart">Your bag</Link></div>
        <div className="footer-newsletter"><span className="eyebrow">A note from us</span><h3>Good things in your inbox.</h3><p>Demo sign-up only. No email is collected or sent.</p><form onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); window.dispatchEvent(new CustomEvent('shopease:toast', { detail: 'Thanks! This newsletter sign-up is a demo; no email was sent.' })); }}><input type="email" required placeholder="Your email address" aria-label="Email address" /><button type="submit" aria-label="Subscribe"><ArrowRight size={18} /></button></form></div>
      </div>
      <div className="footer-bottom"><div className="shell footer-bottom-inner"><span>© {new Date().getFullYear()} ShopEase. Made for good finds.</span><span>Demo checkout&nbsp; · &nbsp;No payment collected</span></div></div>
    </footer>
  );
}
