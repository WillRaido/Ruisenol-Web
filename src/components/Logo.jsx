// Clean, geometric songbird icon + wordmark. Built from simple shapes
// (body, head, beak, wing, tail) so the silhouette reads clearly as a
// bird at small sizes, with an emerald-to-gold gradient fill.
export default function Logo({ className = '', iconOnly = false }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        width="36"
        height="36"
        className="shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ruisenol-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="55%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#f0ac2f" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="62" height="62" rx="18" fill="url(#ruisenol-grad)" />

        {/* Tail feathers */}
        <path d="M15 40 L24 34 L24 40 L16 45Z" fill="#05070a" fillOpacity="0.9" />
        {/* Body */}
        <ellipse cx="33" cy="36" rx="14" ry="10" fill="#05070a" fillOpacity="0.9" />
        {/* Wing */}
        <path
          d="M26 32c4-4 11-4 14 1-4 1-9 1-14 3z"
          fill="#0a0e14"
          fillOpacity="0.5"
        />
        {/* Head */}
        <circle cx="45" cy="28" r="7.5" fill="#05070a" fillOpacity="0.9" />
        {/* Beak */}
        <path d="M52 27 L58 29 L52 31Z" fill="#f7c968" />
        {/* Eye */}
        <circle cx="47" cy="26" r="1.4" fill="#34d399" />
        {/* Feet */}
        <path
          d="M30 45 L28 49 M35 45 L34 49"
          stroke="#05070a"
          strokeOpacity="0.9"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      {!iconOnly && (
        <span className="font-serif text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Ruiseñol
        </span>
      )}
    </div>
  )
}
