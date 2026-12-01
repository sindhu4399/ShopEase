import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import AppErrorBoundary from './components/AppErrorBoundary.jsx';
import Toast from './components/Toast.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import { useStore } from './context/StoreContext.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Shop = lazy(() => import('./pages/Shop.jsx'));
const ProductDetail = lazy(() => import('./pages/ProductDetail.jsx'));
const Wishlist = lazy(() => import('./pages/Wishlist.jsx'));
const Cart = lazy(() => import('./pages/Cart.jsx'));
const Checkout = lazy(() => import('./pages/Checkout.jsx'));
const OrderSuccess = lazy(() => import('./pages/OrderSuccess.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function App() {
  const { toast, notify } = useStore();
  const location = useLocation();
  const isCheckout = location.pathname === '/checkout' || location.pathname === '/order-success';

  useEffect(() => {
    const handleToast = (event) => notify(event.detail);
    window.addEventListener('shopease:toast', handleToast);
    return () => window.removeEventListener('shopease:toast', handleToast);
  }, [notify]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <ScrollToTop />
      {!isCheckout && <Header />}
      <main id="main-content" className={isCheckout ? 'checkout-main' : ''} tabIndex={-1}>
        <AppErrorBoundary>
          <Suspense fallback={<div className="route-loading" role="status" aria-live="polite">A moment, finding your good things…</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-success" element={<OrderSuccess />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AppErrorBoundary>
      </main>
      {!isCheckout && <Footer />}
      <Toast toast={toast} />
    </>
  );
}

export default App;
