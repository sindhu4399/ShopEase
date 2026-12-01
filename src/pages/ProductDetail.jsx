import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Heart, Minus, Plus, ShieldCheck, Star, Truck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getProduct } from '../api/products.js';
import ApiError from '../components/ApiError.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import ProductImage from '../components/ProductImage.jsx';
import ProductSkeleton from '../components/ProductSkeleton.jsx';
import SeoHead from '../components/SeoHead.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { formatPrice, titleCase } from '../utils/format.js';
import { getAvailableQuantity } from '../utils/stock.js';

export default function ProductDetail() {
  const { id } = useParams();
  const {
    addRecentlyViewed,
    addToCart,
    loading: catalogLoading,
    recentlyViewed,
    toggleWishlist,
    wishlist,
  } = useStore();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [retryAttempt, setRetryAttempt] = useState(0);
  const saved = wishlist.some((item) => item.id === product?.id);

  const loadProduct = useCallback(async (signal) => {
    setLoading(true);
    setError('');
    try {
      const fetchedProduct = await getProduct(id, signal);
      setProduct(fetchedProduct);
      setQuantity(1);
      addRecentlyViewed(fetchedProduct);
    } catch (requestError) {
      if (requestError.name !== 'AbortError') {
        setError(requestError.message || 'This product could not be loaded.');
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [addRecentlyViewed, id]);

  useEffect(() => {
    const controller = new AbortController();
    loadProduct(controller.signal);
    return () => controller.abort();
  }, [loadProduct, retryAttempt]);

  if (loading || (catalogLoading && !product)) {
    return <section className="shell detail-page" role="status" aria-label="Loading product details" aria-busy="true"><ProductSkeleton /><ProductSkeleton /></section>;
  }

  if (error || !product) {
    return (
      <>
        <SeoHead title="Product unavailable | ShopEase" description="This ShopEase product could not be found. Browse the catalog to find another favorite." />
        <section className="shell detail-page">
          <ApiError message={error || 'We could not find this product.'} onRetry={() => setRetryAttempt((attempt) => attempt + 1)} />
          <Link className="text-link" to="/shop"><ArrowLeft size={16} /> Back to the shop</Link>
        </section>
      </>
    );
  }

  const maxQuantity = getAvailableQuantity(product);
  const previousProducts = recentlyViewed.filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <>
      <SeoHead
        title={`${product.title} | ShopEase`}
        description={product.description}
        image={product.image}
        type="product"
      />
      <section className="shell detail-page">
        <div className="breadcrumbs">
          <Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span>
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>{titleCase(product.category)}</Link>
          <span>/</span><strong>{product.title}</strong>
        </div>
        <div className="detail-layout">
          <div className="detail-image">
            <ProductImage src={product.image} alt={product.title} />
          </div>
          <div className="detail-copy">
            <span className="eyebrow">{titleCase(product.category)} · A good find</span>
            <h1>{product.title}</h1>
            <div className="detail-rating">
              <span><Star size={15} fill="currentColor" /> {product.rating?.rate?.toFixed(1) ?? '4.5'}</span>
              <span>{product.rating?.count ?? 0} happy reviews</span>
            </div>
            <div className="detail-price">{formatPrice(product.price)} <span>{formatPrice(product.price * 1.22)}</span></div>
            <p className="detail-description">{product.description}</p>
            <div className="detail-perks">
              <div><Truck size={18} /><span><strong>Simulated shipping</strong><small>Free on demo orders over $75</small></span></div>
              <div><ShieldCheck size={18} /><span><strong>Demo storefront</strong><small>No payment or real order</small></span></div>
            </div>
            <div className="detail-actions">
              <div className="quantity-control" role="group" aria-label="Choose quantity">
                <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((value) => Math.max(1, value - 1))}>
                  <Minus size={15} />
                </button>
                <span aria-live="polite">{quantity}</span>
                <button type="button" aria-label="Increase quantity" disabled={quantity >= maxQuantity} onClick={() => setQuantity((value) => Math.min(maxQuantity, value + 1))}>
                  <Plus size={15} />
                </button>
              </div>
              <button
                type="button"
                className="button button-dark add-to-bag"
                disabled={maxQuantity === 0}
                onClick={() => addToCart(product, quantity)}
              >
                {maxQuantity === 0 ? 'Currently unavailable' : `Add to bag · ${formatPrice(product.price * quantity)}`}
              </button>
              <button
                type="button"
                className={`detail-wishlist ${saved ? 'is-saved' : ''}`}
                onClick={() => toggleWishlist(product)}
                aria-label={`${saved ? 'Remove from' : 'Add to'} wishlist: ${product.title}`}
              >
                <Heart size={20} fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>
            <span className={`detail-stock ${maxQuantity === 0 ? 'is-out-of-stock' : ''}`}>
              <span />{maxQuantity === 0 ? 'Currently out of stock' : `Demo quantity limit: ${maxQuantity} per item`}
            </span>
            <div className="detail-note">A little note: product images and details are provided by our retail catalog partner.</div>
          </div>
        </div>
      </section>
      {previousProducts.length > 0 && (
        <section className="shell recently-viewed section">
          <div className="section-heading">
            <div><span className="eyebrow">Good things you have seen</span><h2>Recently <em>viewed.</em></h2></div>
          </div>
          <ProductGrid products={previousProducts} loading={false} />
        </section>
      )}
    </>
  );
}
