import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "../locate/en/translation.json";
import pt from "../locate/pt/translation.json";
import fr from "../locate/fr/translation.json";
import de from "../locate/de/translation.json";
import it from "../locate/it/translation.json";
import jp from "../locate/jp/translation.json";
import es from "../locate/es/translation.json";
import ar from "../locate/ar/translation.json";
import tr from "../locate/tr/translation.json";

i18n
  .use(LanguageDetector) 
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      pt: { translation: pt },
      fr: { translation: fr },
      de: { translation: de },
      it: { translation: it },
      jp: { translation: jp },
      es: { translation: es },
      ar: { translation: ar },
      tr: { translation: tr },
    },
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;