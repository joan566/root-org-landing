import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import es from './locales/es.json'

export const LANGUAGES = ['es', 'en'] as const
export type Language = (typeof LANGUAGES)[number]

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { es: { translation: es }, en: { translation: en } },
    fallbackLng: 'es',
    supportedLngs: LANGUAGES,
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: 'rootorg.lang',
      caches: ['localStorage'],
    },
    returnObjects: true,
  })

// Keep <html lang>, <title> and the meta description in sync with the language.
const syncDocument = (lng: string) => {
  document.documentElement.lang = lng
  document.title = i18n.t('meta.title')
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', i18n.t('meta.description'))
}
i18n.on('languageChanged', syncDocument)
if (i18n.isInitialized) syncDocument(i18n.resolvedLanguage ?? 'es')

export default i18n
