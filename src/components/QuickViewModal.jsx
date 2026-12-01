import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Heart, Star, Truck, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice, titleCase } from '../utils/format.js';
import { getAvailableQuantity } from '../utils/stock.js';
import ProductImage from './ProductImage.jsx';

export default function QuickViewModal({ product, saved, onClose, onToggleWishlist, onAddToCart }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const rating = product.rating?.rate ?? 4.5;
  const maxQuantity = getAvailableQuantity(product);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const dialog = dialogRef.current;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;

      const focusable = [...dialog.querySelectorAll('button:not(:disabled), a[href]')];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onClose]);

  return createPortal(
    <div
      className="quick-view-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="quick-view-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        aria-describedby="quick-view-description"
        ref={dialogRef}
      >
        <button className="quick-view-close" type="button" onClick={onClose} ref={closeButtonRef} aria-label="Close quick view">
          <X size={20} />
        </button>
        <div className="quick-view-image">
          <ProductImage src={product.image} alt={product.title} />
        </div>
        <div className="quick-view-content">
          <span className="eyebrow">{titleCase(product.category)} · A good find</span>
          <h2 id="quick-view-title">{product.title}</h2>
          <div className="quick-view-rating"><Star size={14} fill="currentColor" /> {rating.toFixed(1)} <span>({product.rating?.count ?? 0} reviews)</span></div>
          <p className="quick-view-price">{formatPrice(product.price)} <span>{formatPrice(product.price * 1.22)}</span></p>
          <p id="quick-view-description" className="quick-view-description">{product.description}</p>
          <div className="quick-view-stock"><Truck size={16} /> Demo limit: up to {maxQuantity} per order</div>
          <div className="quick-view-actions">
            <button type="button" className="button button-dark" onClick={onAddToCart} disabled={maxQuantity === 0}>
              {maxQuantity === 0 ? 'Currently unavailable' : 'Add to bag'}
            </button>
            <button
              type="button"
              className={`detail-wishlist ${saved ? 'is-saved' : ''}`}
              onClick={onToggleWishlist}
              aria-label={`${saved ? 'Remove from' : 'Add to'} wishlist: ${product.title}`}
            >
              <Heart size={19} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>
          <Link className="quick-view-details" to={`/product/${product.id}`} onClick={onClose}>
            Full details <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </div>,
    document.body,
  );
}
