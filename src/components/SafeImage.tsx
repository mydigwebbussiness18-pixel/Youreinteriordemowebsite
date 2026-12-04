import { useState } from 'react';
import { StudioLogo } from './StudioLogo';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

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

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
