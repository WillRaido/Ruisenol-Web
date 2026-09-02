import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import ru from './locales/ru.json'
import es from './locales/es.json'
import en from './locales/en.json'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      ru: { translation: ru },
      es: { translation: es },
      en: { translation: en },
    },
    fallbackLng: 'ru',
    supportedLngs: ['ru', 'es', 'en'],
    nonExplicitSupportedLngs: true,
    detection: {
      // Detect from browser language first, remember manual choice after.
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
    interpolation: { escapeValue: false },
  })

export default i18n
