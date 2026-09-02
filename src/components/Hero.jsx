import { useTranslation } from 'react-i18next'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-terracotta-50 via-sand-50 to-sand-50 px-4 pt-16 pb-20 sm:px-6 sm:pt-24"
    >
      {/* Soft decorative shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-terracotta-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sand-300/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full bg-terracotta-100 px-4 py-1 text-sm font-medium text-terracotta-700">
          {t('hero.eyebrow')}
        </span>

        <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight text-ink-900 sm:text-5xl md:text-6xl">
          {t('hero.title')}
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-ink-700">
          {t('hero.subtitle')}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="w-full rounded-full bg-terracotta-600 px-6 py-3 text-base font-semibold text-white shadow-md transition-all hover:bg-terracotta-700 hover:shadow-lg sm:w-auto"
          >
            {t('hero.ctaPrimary')}
          </a>
          <a
            href="#courses"
            className="w-full rounded-full border border-terracotta-300 bg-white/60 px-6 py-3 text-base font-semibold text-terracotta-700 transition-colors hover:bg-white sm:w-auto"
          >
            {t('hero.ctaSecondary')}
          </a>
        </div>

        <p className="mt-8 text-sm font-medium text-ink-700/80">
          {t('hero.badge')}
        </p>
      </div>
    </section>
  )
}
