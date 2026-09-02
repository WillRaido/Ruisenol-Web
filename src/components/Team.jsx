import { useTranslation } from 'react-i18next'

function Avatar({ initials, dashed = false }) {
  return (
    <div
      className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full text-2xl font-bold ${
        dashed
          ? 'border-2 border-dashed border-emerald-glow-400/40 text-emerald-glow-400/60'
          : 'bg-gradient-to-br from-emerald-glow-400 to-gold-400 text-space-950 shadow-[0_0_30px_rgba(16,185,129,0.35)]'
      }`}
    >
      {initials}
    </div>
  )
}

export default function Team() {
  const { t } = useTranslation()

  return (
    <section
      id="team"
      className="relative bg-slate-50 px-4 py-20 sm:px-6 dark:bg-space-900"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-emerald-glow-600 dark:text-emerald-glow-400">
            {t('team.eyebrow')}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-900 sm:text-4xl dark:text-white">
            {t('team.title')}
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            {t('team.subtitle')}
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-space-800">
            <Avatar initials="M" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-slate-900 dark:text-white">
              {t('team.miguel.name')}
            </h3>
            <p className="text-sm font-medium text-emerald-glow-600 dark:text-emerald-glow-400">
              {t('team.miguel.role')}
            </p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              {t('team.miguel.bio')}
            </p>
          </div>

          <div className="rounded-2xl border border-dashed border-emerald-glow-400/30 bg-white/50 p-8 text-center dark:bg-white/[0.02]">
            <Avatar initials="+" dashed />
            <h3 className="mt-4 font-serif text-xl font-semibold text-slate-900 dark:text-white">
              {t('team.comingSoon.name')}
            </h3>
            <p className="text-sm font-medium text-emerald-glow-500/70 dark:text-emerald-glow-400/60">
              {t('team.comingSoon.role')}
            </p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              {t('team.comingSoon.bio')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
