import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead.jsx';

export default function NotFound() {
  return <><SeoHead title="Page not found | ShopEase" description="This ShopEase page could not be found. Return to the shop to find something good." robots="noindex,follow" /><section className="shell not-found"><span className="eyebrow">A tiny detour</span><h1>Well, this is <em>unexpected.</em></h1><p>That page seems to have wandered off. Let’s get you back to the good stuff.</p><Link to="/" className="button button-dark"><ArrowLeft size={16} /> Back to ShopEase</Link></section></>;
}
