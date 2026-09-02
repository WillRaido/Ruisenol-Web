import { useTranslation } from 'react-i18next'

// TODO: replace placeholder numbers/handles with real ones.
const WHATSAPP_URL = 'https://wa.me/000000000000'
const TELEGRAM_URL = 'https://t.me/ruisenol'
const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com/ruisenol' },
  { label: 'YouTube', href: 'https://youtube.com/@ruisenol' },
  { label: 'TikTok', href: 'https://tiktok.com/@ruisenol' },
]

export default function Contact() {
  const { t } = useTranslation()

  return (
    <section
      id="contact"
      className="bg-ink-900 px-4 py-20 text-center sm:px-6"
    >
      <div className="mx-auto max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-wide text-sand-300">
          {t('contact.eyebrow')}
        </span>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
          {t('contact.title')}
        </h2>
        <p className="mt-4 text-sand-100/80">{t('contact.subtitle')}</p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="w-full rounded-full bg-[#25D366] px-6 py-3 text-base font-semibold text-white shadow-md transition-transform hover:scale-[1.02] sm:w-auto"
          >
            {t('contact.whatsapp')}
          </a>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="w-full rounded-full bg-[#26A5E4] px-6 py-3 text-base font-semibold text-white shadow-md transition-transform hover:scale-[1.02] sm:w-auto"
          >
            {t('contact.telegram')}
          </a>
        </div>

        <div className="mt-10">
          <p className="text-sm font-medium text-sand-100/70">
            {t('contact.follow')}
          </p>
          <div className="mt-3 flex justify-center gap-6">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-sand-200 underline-offset-4 hover:text-white hover:underline"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
