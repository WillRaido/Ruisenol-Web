import { useTranslation } from 'react-i18next'

export default function Testimonials() {
  const { t } = useTranslation()

  return (
    <section id="testimonials" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-terracotta-600">
            {t('testimonials.eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            {t('testimonials.title')}
          </h2>
          <p className="mt-4 text-ink-700">{t('testimonials.subtitle')}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 rounded-2xl border border-terracotta-100 bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-8">
          {/* Video/photo placeholder — swap for real reel/photo later */}
          <div className="flex aspect-video items-center justify-center rounded-xl border-2 border-dashed border-terracotta-200 bg-sand-100 text-center">
            <div className="px-4">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-600 text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-0.5 h-5 w-5"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-ink-700">
                {t('testimonials.william.videoPlaceholder')}
              </p>
            </div>
          </div>

          <div className="text-left">
            <p className="font-serif text-lg italic leading-relaxed text-ink-900">
              “{t('testimonials.william.quote')}”
            </p>
            <div className="mt-4">
              <p className="font-semibold text-ink-900">
                {t('testimonials.william.name')}
              </p>
              <p className="text-sm text-terracotta-600">
                {t('testimonials.william.role')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
