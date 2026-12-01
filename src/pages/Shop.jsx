import { useMemo, useState } from 'react';
import { ArrowDownWideNarrow, SlidersHorizontal, X } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import ApiError from '../components/ApiError.jsx';
import SeoHead from '../components/SeoHead.jsx';
import { titleCase } from '../utils/format.js';

export default function Shop() {
  const { products, loading, error, reloadProducts } = useStore();
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const category = params.get('category') || 'all';
  const search = params.get('search') || '';
  const sortParam = params.get('sort');
  const sort = sortParam === 'popular'
    ? 'rating'
    : ['featured', 'rating', 'price-low', 'price-high'].includes(sortParam)
      ? sortParam
      : 'featured';
  const activeFilterCount = Number(category !== 'all') + Number(Boolean(search));
  const categories = [...new Set(products.map((product) => product.category))];
  const seoTitle = search
    ? `Search results for ${search} | ShopEase`
    : category === 'all'
      ? 'Shop all thoughtful finds | ShopEase'
      : `${titleCase(category)} | ShopEase`;
  const seoDescription = search
    ? `Browse ShopEase products matching ${search}. Find your next everyday favorite.`
    : 'Explore thoughtful finds, browse product categories, and discover your next everyday favorite at ShopEase.';

  const filtered = useMemo(() => {
    let result = [...products];
    if (category !== 'all') result = result.filter((product) => product.category.toLowerCase() === category.toLowerCase());
    if (search) result = result.filter((product) => `${product.title} ${product.description} ${product.category}`.toLowerCase().includes(search.toLowerCase()));
    if (sort === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sort === 'rating') result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    return result;
  }, [products, category, search, sort]);

  function setFilter(key, value) {
    const next = new URLSearchParams(params);
    if (!value || value === 'all' || value === 'featured') next.delete(key);
    else next.set(key, value);
    setParams(next);
  }

  function clearFilters() {
    const next = new URLSearchParams(params);
    next.delete('category');
    next.delete('search');
    setParams(next);
  }

  return <><SeoHead title={seoTitle} description={seoDescription} /><section className="shop-page shell"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><strong>Shop</strong></div><div className="shop-heading"><div><span className="eyebrow">A good place to start</span><h1>{search ? <>Finds for <em>“{search}”</em></> : category === 'all' ? <>The whole <em>good shop.</em></> : <>{titleCase(category)} <em>finds.</em></>}</h1><p>{search ? `${filtered.length} lovely ${filtered.length === 1 ? 'find' : 'finds'} matched your search.` : 'Thoughtful picks for the little (and big) things in your everyday.'}</p></div><span className="shop-count">{loading ? 'Finding your good things…' : `${filtered.length} ${filtered.length === 1 ? 'find' : 'finds'} to explore`}</span></div>
    <div className="shop-toolbar"><button className={`filter-toggle ${filtersOpen ? 'active' : ''}`} onClick={() => setFiltersOpen((open) => !open)} aria-expanded={filtersOpen} aria-controls="shop-filter-sidebar"><SlidersHorizontal size={16} /> Filters <span>{activeFilterCount}</span></button><div className="active-filter">{category !== 'all' && <button onClick={() => setFilter('category', 'all')}>{titleCase(category)} <X size={13} /></button>}{search && <button onClick={() => setFilter('search', '')}>“{search}” <X size={13} /></button>}</div><label className="sort-control"><ArrowDownWideNarrow size={16} /><span>Sort by</span><select value={sort} onChange={(event) => setFilter('sort', event.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="rating">Top rated</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div>
    <div className={`shop-layout ${filtersOpen ? 'filters-visible' : ''}`}><aside id="shop-filter-sidebar" className="filter-sidebar"><div className="filter-heading"><h3>Browse by</h3><button onClick={clearFilters}>Clear all</button></div><button className={`filter-option ${category === 'all' ? 'selected' : ''}`} onClick={() => setFilter('category', 'all')}>All the good things <span>{products.length}</span></button>{categories.map((item) => <button key={item} className={`filter-option ${category === item ? 'selected' : ''}`} onClick={() => setFilter('category', item)}>{titleCase(item)}<span>{products.filter((product) => product.category === item).length}</span></button>)}<div className="filter-note"><span>✦</span><strong>Good to know</strong><p>All prices are easy on the eyes. Shipping is on us over $75.</p></div></aside><div className="shop-products">{error ? <ApiError message={error} onRetry={() => reloadProducts()} /> : <ProductGrid products={filtered} loading={loading} count={8} />}</div></div>
  </section></>;
}
