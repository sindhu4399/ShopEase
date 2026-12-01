import ProductCard from './ProductCard.jsx';
import ProductSkeleton from './ProductSkeleton.jsx';

export default function ProductGrid({ products, loading, count = 8 }) {
  if (loading) return <div className="product-grid" role="status" aria-label="Loading products">{Array.from({ length: count }, (_, index) => <ProductSkeleton key={index} />)}</div>;
  if (!products.length) return <div className="empty-results"><span className="empty-emoji">◌</span><h3>No finds just yet</h3><p>Try another search or category. Your next favorite is out there.</p></div>;
  return <div className="product-grid">{products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>;
}
