// Stylized nightingale (ruiseñor) icon + wordmark.
// `iconOnly` renders just the bird, useful for favicons/small spaces.
export default function Logo({ className = '', iconOnly = false }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        width="36"
        height="36"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="32" fill="#8B4A3B" />
        <path
          d="M20 40c2-10 10-18 20-18 3 0 5 1 5 3s-2 3-4 3c-6 0-11 5-12 12-.3 2-1 3-2.5 3s-2.2-1.5-1.9-3.5z"
          fill="#F4C77B"
        />
        <path
          d="M40 22c2-3 6-4 8-3-.5 2.5-3 5-6 5.5"
          fill="#F4C77B"
        />
        <circle cx="43" cy="21" r="1.6" fill="#3E2723" />
        <path
          d="M22 41c-2 2-5 3-7 2 1-3 4-5 7-5"
          fill="#F4C77B"
        />
      </svg>
      {!iconOnly && (
        <span className="font-serif text-2xl font-bold tracking-tight text-[#3E2723]">
          Ruiseñol
        </span>
      )}
    </div>
  )
}
