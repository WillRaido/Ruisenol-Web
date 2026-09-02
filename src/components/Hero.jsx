import { useTranslation } from 'react-i18next'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section
      id="top"
      className="bg-grid relative overflow-hidden bg-white px-4 pt-20 pb-24 sm:px-6 sm:pt-28 dark:bg-space-950"
    >
      {/* Animated glow orbs for a futuristic depth effect */}
      <div
        aria-hidden="true"
        className="animate-float pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full bg-emerald-glow-400/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-glow pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-glow-400/60 to-transparent"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-emerald-glow-700 dark:text-emerald-glow-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
          {t('hero.eyebrow')}
        </span>

        <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
          <span className="text-gradient">{t('hero.title')}</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-300">
          {t('hero.subtitle')}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="w-full rounded-full bg-gradient-to-r from-emerald-glow-500 to-emerald-glow-600 px-6 py-3 text-base font-semibold text-white shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-transform hover:scale-105 sm:w-auto"
          >
            {t('hero.ctaPrimary')}
          </a>
          <a
            href="#courses"
            className="glass w-full rounded-full px-6 py-3 text-base font-semibold text-slate-700 transition-colors hover:border-emerald-glow-400/60 sm:w-auto dark:text-slate-100"
          >
            {t('hero.ctaSecondary')}
          </a>
        </div>

        <p className="mt-8 text-sm font-medium text-slate-500 dark:text-slate-400">
          {t('hero.badge')}
        </p>
      </div>
    </section>
  )
}
