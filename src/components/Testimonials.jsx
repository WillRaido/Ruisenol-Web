import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useReveal } from '../hooks/useReveal'

/**
 * Vertical "reel"-style video card (9:16), matching the short-form video
 * format students naturally record on their phones. Shows a poster preview
 * until tapped/clicked, then plays inline with a custom control.
 */
function ReelCard({ src, poster, name, role, quote }) {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play()
      setIsPlaying(true)
    } else {
      video.pause()
      setIsPlaying(false)
    }
  }

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_36px_rgba(16,185,129,0.18)] dark:border-white/10">
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-slate-900">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          className="h-full w-full object-cover"
          playsInline
          preload="metadata"
          onPause={() => setIsPlaying(false)}
          onPlay={() => setIsPlaying(true)}
          onEnded={() => setIsPlaying(false)}
          onClick={togglePlay}
        />

        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play testimonial video"
            className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-space-950/90 via-space-950/10 to-space-950/40 transition-colors group-hover:from-space-950/95"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-glow-400 to-gold-400 text-space-950 shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-transform group-hover:scale-110">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="ml-1 h-6 w-6"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>

            <div className="absolute inset-x-0 bottom-0 p-4 text-left">
              <p className="font-serif text-sm leading-snug text-white italic">
                “{quote}”
              </p>
              <p className="mt-2 text-sm font-semibold text-white">{name}</p>
              <p className="text-xs text-emerald-glow-300">{role}</p>
            </div>
          </button>
        )}
      </div>
    </div>
  )
}

/** Placeholder reel card for upcoming testimonials, in the same 9:16 shape. */
function ComingSoonReel({ label }) {
  return (
    <div className="flex aspect-[9/16] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-emerald-glow-400/30 bg-white/50 p-6 text-center dark:bg-white/[0.02]">
      <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-emerald-glow-400/40 text-xl font-bold text-emerald-glow-400/60">
        +
      </span>
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
        {label}
      </p>
    </div>
  )
}

export default function Testimonials() {
  const { t } = useTranslation()
  const [ref, visible] = useReveal()

  return (
    <section
      id="testimonials"
      className="relative bg-white px-4 py-20 sm:px-6 dark:bg-space-950"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-emerald-glow-600 dark:text-emerald-glow-400">
            {t('testimonials.eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-900 sm:text-4xl dark:text-white">
            {t('testimonials.title')}
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div
          ref={ref}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4"
        >
          <div className={`reveal reveal-0 ${visible ? 'is-visible' : ''}`}>
            <ReelCard
              src="/media/testimonials/william-experience.mp4"
              poster="/media/testimonials/william-poster.jpg"
              name={t('testimonials.william.name')}
              role={t('testimonials.william.role')}
              quote={t('testimonials.william.quote')}
            />
          </div>

          <div className={`reveal reveal-1 ${visible ? 'is-visible' : ''}`}>
            <ReelCard
              src="/media/testimonials/family-experience.mp4"
              poster="/media/testimonials/family-poster.jpg"
              name={t('testimonials.family.name')}
              role={t('testimonials.family.role')}
              quote={t('testimonials.family.quote')}
            />
          </div>

          {[2, 3].map((i) => (
            <div
              key={i}
              className={`reveal reveal-${i} ${visible ? 'is-visible' : ''}`}
            >
              <ComingSoonReel label={t('testimonials.comingSoon')} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
