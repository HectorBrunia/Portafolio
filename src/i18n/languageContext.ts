import { createContext } from "react";
import type { Lang, Localized } from "./language";
import type { Translations } from "./translations";

export interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
  pick: (value: Localized) => string;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
