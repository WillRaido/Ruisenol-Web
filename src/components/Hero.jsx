import { useTranslation } from 'react-i18next'
import { useReveal } from '../hooks/useReveal'

export default function Hero() {
  const { t } = useTranslation()
  const [ref, visible] = useReveal()

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-space-950 px-4 pt-24 pb-16 sm:px-6 md:min-h-[92vh] md:pt-0 md:pb-0"
    >
      {/* Cinematic background video, muted/looping like a game-trailer hero.
          Hidden on small phones (perf + avoids autoplay/data issues on
          cellular), shown from `sm` breakpoint up. */}
      <video
        className="absolute inset-0 hidden h-full w-full object-cover opacity-45 sm:block"
        src="/media/testimonials/william-experience.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      {/* Static poster-like gradient background for phones instead of video. */}
      <div className="absolute inset-0 bg-gradient-to-br from-space-900 via-space-950 to-space-900 sm:hidden" />
      <div className="absolute inset-0 bg-gradient-to-b from-space-950/70 via-space-950/80 to-space-950" />
      <div className="bg-grid absolute inset-0 opacity-60" />

      {/* Animated glow orbs for a futuristic depth effect */}
      <div
        aria-hidden="true"
        className="animate-float pointer-events-none absolute -top-32 -right-24 h-72 w-72 rounded-full bg-emerald-glow-400/25 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="animate-glow pointer-events-none absolute top-40 -left-24 h-56 w-56 rounded-full bg-gold-400/20 blur-3xl sm:h-72 sm:w-72"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-glow-400/60 to-transparent"
      />

      <div
        ref={ref}
        className={`reveal relative mx-auto max-w-3xl text-center ${visible ? 'is-visible' : ''}`}
      >
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-emerald-glow-300 sm:text-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
          {t('hero.eyebrow')}
        </span>

        <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl md:text-7xl">
          <span className="text-gradient">{t('hero.title')}</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl px-2 text-base text-slate-300 sm:mt-6 sm:text-lg">
          {t('hero.subtitle')}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
          <a
            href="#contact"
            className="group relative w-full overflow-hidden rounded-full bg-gradient-to-r from-emerald-glow-400 via-emerald-glow-500 to-gold-400 px-7 py-3.5 text-base font-semibold text-space-950 shadow-[0_0_40px_rgba(16,185,129,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_55px_rgba(16,185,129,0.6)] active:scale-[0.98] sm:w-auto"
          >
            <span className="relative z-10">{t('hero.ctaPrimary')}</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/0 via-white/40 to-white/0 transition-transform duration-700 group-hover:translate-x-full" />
          </a>
          <a
            href="#courses"
            className="glass w-full rounded-full px-7 py-3.5 text-base font-semibold text-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-glow-400/60 sm:w-auto"
          >
            {t('hero.ctaSecondary')}
          </a>
        </div>

        <p className="mt-8 text-sm font-medium text-slate-400">
          {t('hero.badge')}
        </p>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:bottom-8 sm:block">
        <div className="animate-float flex h-9 w-6 items-start justify-center rounded-full border-2 border-slate-500/50 p-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow-400" />
        </div>
      </div>
    </section>
  )
}
