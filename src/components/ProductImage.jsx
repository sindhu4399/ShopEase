import { useEffect, useState } from 'react';

const FALLBACK_IMAGE = '/product-fallback.svg';

export default function ProductImage({ src, alt, ...props }) {
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setFailed(!src);
  }, [src]);

  return (
    <img
      {...props}
      src={failed ? FALLBACK_IMAGE : src}
      alt={alt}
      onError={() => setFailed(true)}
    />
  );
}
