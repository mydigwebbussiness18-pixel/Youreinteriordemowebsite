interface StudioLogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export function StudioLogo({ tone = 'dark', size = 'md' }: StudioLogoProps) {
  const strokeColor = tone === 'light' ? '#FAF7F2' : '#1C1917';
  const accentColor = '#A6834D';

  const dimensions =
    size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-11 h-11' : 'w-8 h-8';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={dimensions}
      aria-hidden="true"
    >
      {/* Architectural outer frame */}
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        stroke={accentColor}
        strokeWidth="1.25"
      />
      {/* Interlocking J stem */}
      <path
        d="M21 12V29.5C21 33.09 18.09 36 14.5 36C12.8 36 11.3 35.3 10.2 34.1"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="square"
      />
      {/* Interlocking architectural D arch */}
      <path
        d="M25 12H30.5C35.75 12 40 16.25 40 21.5V26.5C40 31.75 35.75 36 30.5 36H25V12Z"
        stroke={strokeColor}
        strokeWidth="1.75"
      />
      {/* Subtle gold architectural datum line */}
      <line
        x1="12"
        y1="24"
        x2="35"
        y2="24"
        stroke={accentColor}
        strokeWidth="1"
        strokeOpacity="0.85"
      />
    </svg>
  );
}
