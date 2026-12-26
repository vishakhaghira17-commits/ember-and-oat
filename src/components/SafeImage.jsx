import { useState, useEffect } from 'react';

export const FALLBACK_PHOTO =
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80';

export default function SafeImage({
  src,
  alt,
  className = '',
  style,
  eager = false,
  fallbackSrc = FALLBACK_PHOTO,
}) {
  const [imgSrc, setImgSrc] = useState(src);
  const [failedTwice, setFailedTwice] = useState(false);

  useEffect(() => {
    setImgSrc(src);
    setFailedTwice(false);
  }, [src]);

  const handleError = () => {
    if (imgSrc !== fallbackSrc && !failedTwice) {
      setImgSrc(fallbackSrc);
    } else {
      setFailedTwice(true);
    }
  };

  if (failedTwice) {
    return (
      <div
        className={`ph-fallback ${className}`.trim()}
        style={style}
        role="img"
        aria-label={alt}
      />
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={handleError}
    />
  );
}
