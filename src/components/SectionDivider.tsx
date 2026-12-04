import { memo, type CSSProperties } from 'react';

export type DividerVariant =
  | 'inlay'
  | 'drafted-ticks'
  | 'arch'
  | 'stepped'
  | 'monograph';

export type DividerTone =
  | 'light'
  | 'alabaster'
  | 'dark'
  | 'light-to-dark'
  | 'dark-to-light';

interface SectionDividerProps {
  variant?: DividerVariant;
  tone?: DividerTone;
  topBg?: string;
  bottomBg?: string;
  className?: string;
}

export const SectionDivider = memo(function SectionDivider({
  variant = 'inlay',
  tone = 'light',
  topBg,
  bottomBg,
  className = '',
}: SectionDividerProps) {
  const isDarkSurface = tone === 'dark';

  const defaultColor =
    tone === 'dark'
      ? '#1C1917'
      : tone === 'alabaster'
        ? '#F6F2EB'
        : '#FAF7F2';

  const upperColor =
    topBg || (tone === 'dark-to-light' ? '#1C1917' : defaultColor);
  const lowerColor =
    bottomBg ||
    (tone === 'light-to-dark'
      ? '#1C1917'
      : tone === 'dark-to-light'
        ? '#FAF7F2'
        : defaultColor);

  const splitBgStyle: CSSProperties =
    upperColor === lowerColor
      ? { backgroundColor: upperColor }
      : {
          background: `linear-gradient(to bottom, ${upperColor} 50%, ${lowerColor} 50%)`,
        };

  const ruleBorderColor = isDarkSurface
    ? 'bg-[#FAF7F2]/14'
    : 'bg-[#3D322B]/14';

  const tickColor = isDarkSurface ? 'bg-[#FAF7F2]/25' : 'bg-[#3D322B]/25';
  const goldStroke =
    isDarkSurface || tone === 'light-to-dark' || tone === 'dark-to-light'
      ? '#C6A46E'
      : '#A6834D';

  if (variant === 'arch') {
    return (
      <div
        aria-hidden="true"
        className={`relative w-full overflow-hidden select-none leading-none ${className}`}
        style={{ backgroundColor: upperColor }}
      >
        <svg
          viewBox="0 0 1440 36"
          preserveAspectRatio="none"
          className="block w-full h-5 sm:h-7 lg:h-9"
        >
          <path
            d="M0,36 L0,28 C280,28 480,6 720,6 C960,6 1160,28 1440,28 L1440,36 Z"
            fill={lowerColor}
          />
          <path
            d="M0,28 C280,28 480,6 720,6 C960,6 1160,28 1440,28"
            fill="none"
            stroke={goldStroke}
            strokeOpacity="0.5"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'stepped') {
    return (
      <div
        aria-hidden="true"
        className={`relative w-full overflow-hidden select-none leading-none ${className}`}
        style={{ backgroundColor: upperColor }}
      >
        <svg
          viewBox="0 0 1440 32"
          preserveAspectRatio="none"
          className="block w-full h-5 sm:h-6 lg:h-8"
        >
          <path
            d="M0,32 L0,22 L420,22 L468,8 L972,8 L1020,22 L1440,22 L1440,32 Z"
            fill={lowerColor}
          />
          <path
            d="M0,22 L420,22 L468,8 L972,8 L1020,22 L1440,22"
            fill="none"
            stroke={goldStroke}
            strokeOpacity="0.48"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'drafted-ticks') {
    return (
      <div
        aria-hidden="true"
        className={`relative w-full overflow-hidden select-none ${className}`}
        style={splitBgStyle}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-2.5 sm:py-3 flex items-center gap-3 sm:gap-5">
          <span className={`h-px flex-1 ${ruleBorderColor}`} />
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className={`w-px h-2 ${tickColor}`} />
            <span className="w-6 sm:w-10 h-px bg-gradient-to-r from-transparent to-[#A6834D]/65" />
            <span
              className="w-1.5 h-1.5 rotate-45 border"
              style={{
                borderColor: goldStroke,
                backgroundColor: lowerColor,
              }}
            />
            <span className="w-6 sm:w-10 h-px bg-gradient-to-l from-transparent to-[#A6834D]/65" />
            <span className={`w-px h-2 ${tickColor}`} />
          </div>
          <span className={`h-px flex-1 ${ruleBorderColor}`} />
        </div>
      </div>
    );
  }

  if (variant === 'monograph') {
    return (
      <div
        aria-hidden="true"
        className={`relative w-full overflow-hidden select-none ${className}`}
        style={splitBgStyle}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-2.5 sm:py-3 flex items-center">
          <span className={`h-px flex-1 ${ruleBorderColor}`} />
          <div className="mx-4 sm:mx-6 flex items-center gap-2.5 shrink-0">
            <span
              className="w-3 sm:w-5 h-px"
              style={{ backgroundColor: goldStroke, opacity: 0.6 }}
            />
            <span
              className="inline-flex items-center justify-center w-5 h-5 border rotate-45"
              style={{
                borderColor: `${goldStroke}80`,
                backgroundColor: lowerColor,
              }}
            >
              <span
                className="w-1.5 h-1.5"
                style={{ backgroundColor: goldStroke, opacity: 0.85 }}
              />
            </span>
            <span
              className="w-3 sm:w-5 h-px"
              style={{ backgroundColor: goldStroke, opacity: 0.6 }}
            />
          </div>
          <span className={`h-px flex-1 ${ruleBorderColor}`} />
        </div>
      </div>
    );
  }

  // Default: 'inlay' — ultra-slim flush metallic inlay seam
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden select-none ${className}`}
      style={splitBgStyle}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-1 flex items-center">
        <div className="relative w-full h-px">
          <div className={`absolute inset-0 ${ruleBorderColor}`} />
          <div
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-40 sm:w-72"
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${goldStroke} 50%, transparent 100%)`,
              opacity: 0.72,
            }}
          />
          <span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45"
            style={{
              backgroundColor: lowerColor,
              border: `1px solid ${goldStroke}`,
            }}
          />
        </div>
      </div>
    </div>
  );
});
