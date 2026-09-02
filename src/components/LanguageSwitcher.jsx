import { useTranslation } from 'react-i18next'

const LANGUAGES = [
  { code: 'ru', label: 'RU' },
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
]

export default function LanguageSwitcher({ className = '' }) {
  const { i18n } = useTranslation()
  const current = i18n.resolvedLanguage || i18n.language || 'ru'

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border border-emerald-glow-500/25 bg-white/70 p-1 dark:bg-white/5 ${className}`}
    >
      {LANGUAGES.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          onClick={() => i18n.changeLanguage(code)}
          className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
            current.startsWith(code)
              ? 'bg-emerald-glow-500 text-white shadow-[0_0_12px_rgba(16,185,129,0.5)]'
              : 'text-slate-600 hover:bg-emerald-glow-500/10 dark:text-slate-300'
          }`}
          aria-pressed={current.startsWith(code)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
