import { useTranslation } from 'react-i18next'
import Logo from './Logo'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-terracotta-100 bg-sand-50 px-4 py-8 text-center sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3">
        <Logo />
        <p className="text-sm text-ink-700">{t('footer.tagline')}</p>
        <p className="text-xs text-ink-700/60">
          © {year} Ruiseñol. {t('footer.rights')}
        </p>
      </div>
    </footer>
  )
}
