import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from '../locales/en.json';
import te from '../locales/te.json';
import ta from '../locales/ta.json';
import ka from '../locales/ka.json';
import ml from '../locales/ml.json';
import hi from '../locales/hi.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      te: { translation: te },
      ta: { translation: ta },
      ka: { translation: ka },
      ml: { translation: ml },
      hi: { translation: hi },
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;