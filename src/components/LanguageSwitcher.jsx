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
      className={`inline-flex items-center gap-1 rounded-full border border-terracotta-200 bg-white/70 p-1 ${className}`}
    >
      {LANGUAGES.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          onClick={() => i18n.changeLanguage(code)}
          className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
            current.startsWith(code)
              ? 'bg-terracotta-600 text-white'
              : 'text-ink-700 hover:bg-terracotta-100'
          }`}
          aria-pressed={current.startsWith(code)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
