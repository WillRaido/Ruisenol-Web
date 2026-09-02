import { useTranslation } from 'react-i18next'

export default function Testimonials() {
  const { t } = useTranslation()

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

        <div className="mt-12 grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-8 dark:border-white/10 dark:bg-space-800">
          {/* Video/photo placeholder — swap for real reel/photo later */}
          <div className="flex aspect-video items-center justify-center rounded-xl border-2 border-dashed border-emerald-glow-400/30 bg-slate-50 text-center dark:bg-white/[0.02]">
            <div className="px-4">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-glow-400 to-gold-400 text-space-950 shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-0.5 h-5 w-5"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {t('testimonials.william.videoPlaceholder')}
              </p>
            </div>
          </div>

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
