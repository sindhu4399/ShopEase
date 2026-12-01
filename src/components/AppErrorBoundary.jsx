import { Component } from 'react';

export default class AppErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('ShopEase could not render this page:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="shell route-error" role="alert" aria-labelledby="route-error-title">
          <span className="eyebrow">A tiny detour</span>
          <h1 id="route-error-title">This page couldn’t load.</h1>
          <p>Refresh ShopEase to try loading it again.</p>
          <button className="button button-dark" type="button" onClick={() => window.location.reload()}>
            Reload ShopEase
          </button>
        </section>
      );
    }

    return this.props.children;
  }
}
