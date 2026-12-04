import { memo } from 'react';

interface StudioLogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export const StudioLogo = memo(function StudioLogo({
  tone = 'dark',
  size = 'md',
}: StudioLogoProps) {
  const ringClass =
    tone === 'light'
      ? 'border-[#C6A46E]/80 shadow-[0_2px_10px_rgba(0,0,0,0.35)]'
      : 'border-[#A6834D]/65 shadow-[0_2px_8px_rgba(28,25,23,0.12)]';

  const dimensions =
    size === 'sm'
      ? 'w-11 h-11'
      : size === 'lg'
        ? 'w-16 h-16'
        : 'w-11 h-11 sm:w-12 sm:h-12 md:w-[54px] md:h-[54px]';

  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden border bg-[#F4E4C8] p-[3px] shrink-0 ${dimensions} ${ringClass}`}
    >
      <picture className="block w-full h-full">
        <source srcSet="/assets/aistudio/image_2925e8d6.webp" type="image/webp" />
        <img
          src="/assets/aistudio/image_2925e8d6.png"
          alt="JD Studio logo"
          loading="eager"
          decoding="sync"
          className="w-full h-full object-contain object-center select-none rounded-full"
        />
      </picture>
    </span>
  );
});
