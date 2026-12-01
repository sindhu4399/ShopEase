import { ArrowDownRight, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import ApiError from '../components/ApiError.jsx';
import SeoHead from '../components/SeoHead.jsx';
import { titleCase } from '../utils/format.js';

const categoryDetails = [
  { slug: "women's clothing", label: 'For her', className: 'category-women', icon: '✳', note: 'Little things, big joy' },
  { slug: "men's clothing", label: 'For him', className: 'category-men', icon: '↗', note: 'Everyday, elevated' },
  { slug: 'jewelery', label: 'Jewelry', className: 'category-jewelry', icon: '✧', note: 'A little extra sparkle' },
  { slug: 'electronics', label: 'Tech & home', className: 'category-tech', icon: '⌁', note: 'Clever by design' },
];

export default function Home() {
  const { products, loading, error, reloadProducts } = useStore();
  const featured = products.slice(0, 4);
  const popular = products.slice(4, 8);
  const categories = [...new Set(products.map((product) => product.category))];

  return (
    <>
      <SeoHead
        title="ShopEase | Everyday finds, thoughtfully picked"
        description="Shop thoughtful everyday finds across style, jewelry, and tech. Discover favorites at ShopEase."
      />
      <section className="hero">
        <div className="hero-bg-shape shape-one" /><div className="hero-bg-shape shape-two" />
        <div className="shell hero-content">
          <div className="hero-copy"><span className="eyebrow hero-eyebrow"><Sparkles size={14} /> Your little corner of good things</span><h1>Find your<br /><em>everyday</em> favorite.</h1><p>Thoughtful finds for however you do your thing. Good quality, fair prices, a little extra joy.</p><div className="hero-actions"><Link to="/shop" className="button button-light">Take a look <ArrowUpRight size={17} /></Link><a className="hero-text-link" href="#categories">Find your kind of thing <ArrowDownRight size={16} /></a></div><div className="hero-proof"><div className="proof-avatars"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><strong>Good finds, happy people</strong><small>Little moments matter.</small></div></div></div>
          <div className="hero-visual"><div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" /><div className="hero-image-frame"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85" alt="Curated wardrobe and accessories" fetchPriority="high" /></div><div className="hero-float-card"><span className="float-icon">✦</span><span><strong>A good find</strong><small>Picked just for you</small></span><ArrowUpRight size={16} /></div><div className="hero-sticker">good<br />things<br /><span>inside</span></div></div>
        </div>
        <div className="hero-bottom shell"><span>MADE FOR YOUR EVERYDAY</span><span className="hero-bottom-line" /><span>SCROLL A LITTLE <ArrowDownRight size={14} /></span></div>
      </section>

      <section className="trust-strip"><div className="shell trust-items"><div><span>✧</span> Thoughtfully picked</div><div><span>↗</span> Good prices, always</div><div><span>♡</span> Demo checkout, no payment</div><div><span>◉</span> Your data stays yours</div></div></section>

      <section className="section shell category-section" id="categories">
        <div className="section-heading"><div><span className="eyebrow">A little bit of everything</span><h2>What are you <em>in the mood for?</em></h2></div><Link to="/shop" className="text-link">Browse it all <ArrowRight size={16} /></Link></div>
        <div className="category-grid">{categoryDetails.map((category, index) => <Link key={category.slug} to={`/shop?category=${encodeURIComponent(category.slug)}`} className={`category-card ${category.className}`}><span className="category-art" aria-hidden="true">{category.icon}</span><span className="category-card-copy"><small>{category.note}</small><strong>{category.label}</strong><span className="category-arrow"><ArrowUpRight size={17} /></span></span><span className="category-index">0{index + 1}</span></Link>)}</div>
        {categories.length > 0 && <span className="visually-hidden">Available categories: {categories.map(titleCase).join(', ')}</span>}
      </section>

      <section className="section featured-section"><div className="shell"><div className="section-heading"><div><span className="eyebrow">The ones we keep coming back to</span><h2>Currently <em>on our mind.</em></h2></div><Link to="/shop?sort=popular" className="text-link">See the good finds <ArrowRight size={16} /></Link></div>{error ? <ApiError message={error} onRetry={() => reloadProducts()} /> : <ProductGrid products={featured} loading={loading} count={4} />}</div></section>

      <section className="editorial-band"><div className="shell editorial-inner"><div className="editorial-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85" alt="A relaxed, everyday look" loading="lazy" /><span className="editorial-stamp">A GOOD<br />CHOICE</span></div><div className="editorial-copy"><span className="eyebrow"><Sparkles size={13} /> A little less ordinary</span><h2>Good things<br />should feel <em>like you.</em></h2><p>Not more stuff. Just the right stuff. We bring together everyday favorites that feel considered, work beautifully, and make you glad you found them.</p><Link className="button button-dark" to="/shop">Meet your next favorite <ArrowRight size={17} /></Link><span className="editorial-handwritten">That's the good stuff <span>↗</span></span></div></div></section>

      <section className="section shell popular-section"><div className="section-heading"><div><span className="eyebrow">Loved around here</span><h2>Good things, <em>going places.</em></h2></div><Link to="/shop" className="text-link">Explore the shop <ArrowRight size={16} /></Link></div><ProductGrid products={popular} loading={loading} count={4} /></section>

      <section className="newsletter-banner"><div className="shell newsletter-content"><div><span className="eyebrow">The occasional good email</span><h2>Lovely things, <em>now and then.</em></h2><p>New finds, small joys, and deals worth opening your inbox for. Sign-up is a demo; no email is sent.</p></div><form onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); window.dispatchEvent(new CustomEvent('shopease:toast', { detail: 'Thanks! This newsletter sign-up is a demo; no email was sent.' })); }}><input type="email" placeholder="Your email address" aria-label="Your email address" required /><button type="submit" className="button button-dark">Count me in <ArrowRight size={16} /></button></form></div></section>
    </>
  );
}
