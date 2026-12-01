import { useEffect } from 'react';

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export default function SeoHead({ title, description, image, type = 'website', robots = 'index,follow' }) {
  useEffect(() => {
    const metaDescription = description.slice(0, 160);
    document.title = title;
    setMeta('name', 'description', metaDescription);
    setMeta('name', 'robots', robots);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', metaDescription);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', window.location.href);
    setMeta('property', 'og:image', image || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85');
    setMeta('property', 'og:image:alt', title);
    setMeta('property', 'og:site_name', 'ShopEase');
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', metaDescription);
    setMeta('name', 'twitter:image', image || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85');
    setMeta('name', 'twitter:image:alt', title);
  }, [title, description, image, type, robots]);

  return null;
}
