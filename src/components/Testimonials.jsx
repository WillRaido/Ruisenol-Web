import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useReveal } from '../hooks/useReveal'

function VideoTestimonial({ src }) {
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
    <div className="group relative aspect-video overflow-hidden rounded-xl border border-emerald-glow-400/20 bg-slate-950">
      <video
        ref={videoRef}
        src={src}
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
          className="absolute inset-0 flex items-center justify-center bg-space-950/30 transition-colors group-hover:bg-space-950/40"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-glow-400 to-gold-400 text-space-950 shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-transform group-hover:scale-110">
            <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-6 w-6">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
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
      <div className="mx-auto max-w-4xl">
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
          className={`reveal mt-12 grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-8 dark:border-white/10 dark:bg-space-800 ${visible ? 'is-visible' : ''}`}
        >
          <VideoTestimonial src="/media/testimonials/william-experience.mp4" />

          <div className="text-left">
            <p className="font-serif text-lg italic leading-relaxed text-slate-900 dark:text-white">
              “{t('testimonials.william.quote')}”
            </p>
            <div className="mt-4">
              <p className="font-semibold text-slate-900 dark:text-white">
                {t('testimonials.william.name')}
              </p>
              <p className="text-sm text-emerald-glow-600 dark:text-emerald-glow-400">
                {t('testimonials.william.role')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
