import { useTranslation } from 'react-i18next'
import { useReveal } from '../hooks/useReveal'

export default function Courses() {
  const { t } = useTranslation()
  const items = t('courses.items', { returnObjects: true })
  const [headerRef, headerVisible] = useReveal()
  const [gridRef, gridVisible] = useReveal()

  return (
    <section
      id="courses"
      className="relative bg-white px-4 py-20 sm:px-6 dark:bg-space-950"
    >
      <div className="mx-auto max-w-6xl">
        <div
          ref={headerRef}
          className={`reveal mx-auto max-w-2xl text-center ${headerVisible ? 'is-visible' : ''}`}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-emerald-glow-600 dark:text-emerald-glow-400">
            {t('courses.eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-900 sm:text-4xl dark:text-white">
            {t('courses.title')}
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            {t('courses.subtitle')}
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((item, i) => (
            <div
              key={i}
              className={`reveal reveal-${Math.min(i, 4)} group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-glow-400/50 hover:shadow-[0_12px_36px_rgba(16,185,129,0.18)] dark:border-white/10 dark:bg-space-800 dark:hover:shadow-[0_12px_36px_rgba(16,185,129,0.14)] ${gridVisible ? 'is-visible' : ''}`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-emerald-glow-400/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-emerald-glow-400/20"
              />
              <span className="mb-3 inline-block w-fit rounded-full bg-gradient-to-r from-emerald-glow-500/15 to-gold-400/15 px-3 py-1 text-xs font-semibold text-emerald-glow-700 dark:text-emerald-glow-300">
                {item.tag}
              </span>
              <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
