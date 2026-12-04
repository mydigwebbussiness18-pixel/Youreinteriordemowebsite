import { memo, useEffect, useState } from 'react';
import { StudioLogo } from './StudioLogo';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  fallbackTitle?: string;
}

export function getWebpCandidate(src: string): string | null {
  if (
    (src.startsWith('/assets/images/') || src.startsWith('/src/assets/images/')) &&
    src.endsWith('.jpg')
  ) {
    return `${src.slice(0, -4)}.webp`;
  }
  if (src.startsWith('/assets/aistudio/') && src.endsWith('.png')) {
    return `${src.slice(0, -4)}.webp`;
  }
  return null;
}

export const SafeImage = memo(function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  sizes,
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE8DC] via-[#E5DAC8] to-[#D6C7B2] text-[#3D322B] p-6 text-center ${className}`}
      >
        <StudioLogo tone="dark" size="lg" />
        <span className="mt-3 font-serif text-lg tracking-wide text-[#1C1917]">
          {fallbackTitle || 'JD Studio'}
        </span>
        <span className="mt-1 text-xs text-[#3D322B]/70">
          Architectural Interior Visual
        </span>
      </div>
    );
  }

  const webpSrc = getWebpCandidate(src);
  const decoding = loading === 'eager' ? 'sync' : 'async';

  return (
    <picture className="block w-full h-full">
      {webpSrc && <source srcSet={webpSrc} type="image/webp" sizes={sizes} />}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        sizes={sizes}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </picture>
  );
});
