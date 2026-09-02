import { useTranslation } from 'react-i18next'

function Avatar({ initials, dashed = false }) {
  return (
    <div
      className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full text-2xl font-bold ${
        dashed
          ? 'border-2 border-dashed border-terracotta-300 text-terracotta-300'
          : 'bg-terracotta-600 text-white'
      }`}
    >
      {initials}
    </div>
  )
}

export default function Team() {
  const { t } = useTranslation()

  return (
    <section id="team" className="bg-terracotta-50/60 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-terracotta-600">
            {t('team.eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            {t('team.title')}
          </h2>
          <p className="mt-4 text-ink-700">{t('team.subtitle')}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
          <div className="rounded-2xl border border-terracotta-100 bg-white p-8 text-center shadow-sm">
            <Avatar initials="M" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-ink-900">
              {t('team.miguel.name')}
            </h3>
            <p className="text-sm font-medium text-terracotta-600">
              {t('team.miguel.role')}
            </p>
            <p className="mt-3 text-sm text-ink-700">{t('team.miguel.bio')}</p>
          </div>

          <div className="rounded-2xl border border-dashed border-terracotta-200 bg-white/50 p-8 text-center">
            <Avatar initials="+" dashed />
            <h3 className="mt-4 font-serif text-xl font-semibold text-ink-900">
              {t('team.comingSoon.name')}
            </h3>
            <p className="text-sm font-medium text-terracotta-400">
              {t('team.comingSoon.role')}
            </p>
            <p className="mt-3 text-sm text-ink-700">
              {t('team.comingSoon.bio')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
