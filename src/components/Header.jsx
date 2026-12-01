import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function Header() {
  const { cartCount, wishlist } = useStore();
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setSearch(new URLSearchParams(location.search).get('search') || '');
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  function submitSearch(event) {
    event.preventDefault();
    navigate(`/shop${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ''}`);
    setMenuOpen(false);
  }

  return (
    <>
      <div className="announcement">Demo shipping is free on orders over $75 <span>✦</span></div>
      <header className="site-header">
        <div className="header-main shell">
          <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="site-navigation">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <Link className="brand" to="/" aria-label="ShopEase home">
            <span className="brand-mark">s<span>.</span></span><span className="brand-name">shop<span>ease</span></span>
          </Link>
          <form className="search-form" onSubmit={submitSearch} role="search">
            <Search size={18} />
            <input aria-label="Search products" placeholder="Search for something lovely..." value={search} onChange={(event) => setSearch(event.target.value)} />
            {search && <button className="search-clear" type="button" onClick={() => setSearch('')} aria-label="Clear search"><X size={16} /></button>}
            <button type="submit" className="search-submit">Search</button>
          </form>
          <div className="header-actions">
            <Link to="/wishlist" className="header-action"><span className="action-icon"><Heart size={20} />{wishlist.length > 0 && <span className="count-badge">{wishlist.length}</span>}</span><span className="action-label">Wishlist</span></Link>
            <Link to="/cart" className="header-action"><span className="action-icon"><ShoppingBag size={21} />{cartCount > 0 && <span className="count-badge">{cartCount}</span>}</span><span className="action-label">Your bag</span></Link>
          </div>
        </div>
        <nav id="site-navigation" className={`category-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Product categories">
          <div className="shell nav-inner">
            <NavLink to="/shop" onClick={() => setMenuOpen(false)}>Shop all</NavLink>
            <NavLink to="/shop?category=women%27s%20clothing" onClick={() => setMenuOpen(false)}>For her</NavLink>
            <NavLink to="/shop?category=men%27s%20clothing" onClick={() => setMenuOpen(false)}>For him</NavLink>
            <NavLink to="/shop?category=jewelery" onClick={() => setMenuOpen(false)}>Jewelry</NavLink>
            <NavLink to="/shop?category=electronics" onClick={() => setMenuOpen(false)}>Tech & home</NavLink>
            <NavLink to="/shop?sort=popular" onClick={() => setMenuOpen(false)} className="nav-deals">The good finds <span>✦</span></NavLink>
            <span className="nav-note">Thoughtful finds. Everyday joy.</span>
          </div>
        </nav>
      </header>
    </>
  );
}
