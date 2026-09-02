// Stylized nightingale (ruiseñor) icon + wordmark, redesigned with a
// futuristic emerald/gold gradient and geometric, low-poly silhouette.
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
        <path
          d="M18 42c2-11 11-19 21-19 3 0 5 1 5 3s-2 3-4 3c-7 0-12 5-13 13-.3 2.2-1 3.4-2.7 3.4S17.6 44.2 18 42z"
          fill="#05070a"
          fillOpacity="0.88"
        />
        <path d="M39 23c2-3 6-4 8-3-.5 2.5-3 5-6 5.5" fill="#05070a" fillOpacity="0.88" />
        <circle cx="42" cy="22" r="1.6" fill="#f7c968" />
        <path d="M20 43c-2 2-5 3-7 2 1-3 4-5 7-5" fill="#05070a" fillOpacity="0.88" />
      </svg>
      {!iconOnly && (
        <span className="font-serif text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Ruiseñol
        </span>
      )}
    </div>
  )
}
