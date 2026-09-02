import { useTranslation } from 'react-i18next'
import Logo from './Logo'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-8 text-center sm:px-6 dark:border-white/10 dark:bg-space-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3">
        <Logo />
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {t('footer.tagline')}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-500">
          © {year} Ruiseñol. {t('footer.rights')}
        </p>
      </div>
    </footer>
  )
}
