import { ArrowRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import SeoHead from '../components/SeoHead.jsx';

export default function Wishlist() {
  const { wishlist } = useStore();
  return <><SeoHead title="Your wishlist | ShopEase" description="Keep your favorite ShopEase finds in one place." robots="noindex,follow" /><section className="shell collection-page"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><strong>Your wishlist</strong></div><div className="collection-heading"><span className="collection-icon"><Heart size={21} /></span><div><span className="eyebrow">The things you love</span><h1>Your <em>good list.</em></h1><p>{wishlist.length ? `${wishlist.length} good ${wishlist.length === 1 ? 'find' : 'finds'} saved for later.` : 'Save your favorites here for another day.'}</p></div></div>{wishlist.length ? <ProductGrid products={wishlist} loading={false} /> : <div className="empty-collection"><div className="empty-illustration">♡</div><h2>A little room for things you love.</h2><p>Tap the heart on anything that catches your eye. We’ll keep it safe right here.</p><Link to="/shop" className="button button-dark">Find your favorites <ArrowRight size={16} /></Link></div>}</section></>;
}
