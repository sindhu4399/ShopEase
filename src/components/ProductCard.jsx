import { useCallback, useState } from 'react';
import { Eye, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { formatPrice, titleCase } from '../utils/format.js';
import QuickViewModal from './QuickViewModal.jsx';
import ProductImage from './ProductImage.jsx';

export default function ProductCard({ product, index = 0 }) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const saved = wishlist.some((item) => item.id === product.id);
  const rating = product.rating?.rate ?? 4.5;
  const compareAt = product.price * 1.22;
  const closeQuickView = useCallback(() => setQuickViewOpen(false), []);

  return (
    <>
      <article className="product-card" style={{ '--card-index': index }}>
        <div className="product-image-wrap">
          <Link to={`/product/${product.id}`} className="product-image-link" aria-label={`View ${product.title}`}>
            <ProductImage src={product.image} alt={product.title} loading="lazy" />
          </Link>
          {index % 4 === 1 && <span className="product-tag">A good find</span>}
          <button type="button" className={`wishlist-button ${saved ? 'is-saved' : ''}`} onClick={() => toggleWishlist(product)} aria-label={`${saved ? 'Remove from' : 'Add to'} wishlist: ${product.title}`}>
            <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
          </button>
          <div className="product-card-actions">
            <button type="button" className="quick-view-button" onClick={() => setQuickViewOpen(true)} aria-label={`Quick view ${product.title}`}>
              <Eye size={15} /> <span>Quick view</span>
            </button>
            <button type="button" className="quick-add" onClick={() => addToCart(product)}>
              Add to bag <span aria-hidden="true">+</span>
            </button>
          </div>
        </div>
        <div className="product-info">
          <span className="product-category">{titleCase(product.category)}</span>
          <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
          <div className="product-rating"><Star size={13} fill="currentColor" /><span>{rating.toFixed(1)}</span><span className="rating-count">({product.rating?.count ?? 24})</span></div>
          <div className="product-prices"><span className="product-price">{formatPrice(product.price)}</span><span className="compare-price">{formatPrice(compareAt)}</span></div>
        </div>
      </article>
      {quickViewOpen && (
        <QuickViewModal
          product={product}
          saved={saved}
          onClose={closeQuickView}
          onToggleWishlist={() => toggleWishlist(product)}
          onAddToCart={() => {
            addToCart(product);
            closeQuickView();
          }}
        />
      )}
    </>
  );
}
