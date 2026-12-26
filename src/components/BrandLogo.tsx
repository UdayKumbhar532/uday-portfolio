interface BrandLogoProps {
  size?: 'sm' | 'md';
  showTagline?: boolean;
}

export default function BrandLogo({
  size = 'sm',
  showTagline = false,
}: BrandLogoProps) {
  const iconSize = size === 'md' ? 'w-9 h-9' : 'w-7 h-7';
  const textSize = size === 'md' ? 'text-xl' : 'text-sm sm:text-base';

  return (
    <span className="inline-flex items-center gap-2.5 select-none group">
      {/* Custom Geometric UK Monogram SVG */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={`${iconSize} shrink-0 drop-shadow-xs group-hover:scale-105 transition-transform duration-200`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="brand-uk-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#brand-uk-grad)" />
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        <path
          d="M15 20V35C15 41.0751 19.9249 46 26 46C28.8 46 31.35 44.95 33.25 43.2"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M36 19V45M36 32L49 20M39.5 29L50 45"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="14" r="3" fill="#38BDF8" />
      </svg>

      <span className="flex flex-col text-left leading-none">
        <span className={`font-display font-extrabold tracking-tight ${textSize}`}>
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
            UDAY
          </span>
          <span className="text-slate-900 dark:text-white">.K</span>
        </span>
        {showTagline && (
          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mt-0.5">
            Dev &amp; AI
          </span>
        )}
      </span>
    </span>
  );
}
