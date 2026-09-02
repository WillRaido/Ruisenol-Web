import { useTranslation } from 'react-i18next'

export default function Courses() {
  const { t } = useTranslation()
  const items = t('courses.items', { returnObjects: true })

  return (
    <section id="courses" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-terracotta-600">
            {t('courses.eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            {t('courses.title')}
          </h2>
          <p className="mt-4 text-ink-700">{t('courses.subtitle')}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex flex-col rounded-2xl border border-terracotta-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="mb-3 inline-block w-fit rounded-full bg-sand-200 px-3 py-1 text-xs font-semibold text-terracotta-700">
                {item.tag}
              </span>
              <h3 className="font-serif text-lg font-semibold text-ink-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-ink-700">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
