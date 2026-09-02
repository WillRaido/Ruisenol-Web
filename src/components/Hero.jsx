import { useTranslation } from 'react-i18next'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-space-950 px-4 sm:px-6"
    >
      {/* Cinematic background video, muted/looping like a game-trailer hero */}
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-45"
        src="/media/testimonials/william-experience.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-space-950/70 via-space-950/80 to-space-950" />
      <div className="bg-grid absolute inset-0 opacity-60" />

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
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-emerald-glow-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
          {t('hero.eyebrow')}
        </span>

        <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
          <span className="text-gradient">{t('hero.title')}</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-slate-300">
          {t('hero.subtitle')}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="w-full rounded-full bg-gradient-to-r from-emerald-glow-500 to-emerald-glow-600 px-7 py-3.5 text-base font-semibold text-white shadow-[0_0_40px_rgba(16,185,129,0.45)] transition-transform hover:scale-105 sm:w-auto"
          >
            {t('hero.ctaPrimary')}
          </a>
          <a
            href="#courses"
            className="glass w-full rounded-full px-7 py-3.5 text-base font-semibold text-slate-100 transition-colors hover:border-emerald-glow-400/60 sm:w-auto"
          >
            {t('hero.ctaSecondary')}
          </a>
        </div>

        <p className="mt-8 text-sm font-medium text-slate-400">
          {t('hero.badge')}
        </p>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="animate-float flex h-9 w-6 items-start justify-center rounded-full border-2 border-slate-500/50 p-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow-400" />
        </div>
      </div>
    </section>
  )
}
