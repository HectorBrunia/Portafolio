export type Lang = "es" | "en";

export type Localized = Record<Lang, string>;

export const LANG_STORAGE_KEY = "portfolio-lang";
export const DEFAULT_LANG: Lang = "es";
export const LANGS: Lang[] = ["es", "en"];

export function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === "es" || stored === "en") return stored;
  } catch {
    // Storage no disponible (modo privado estricto): se usa el idioma por defecto.
  }
  return DEFAULT_LANG;
}

export function storeLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Sin persistencia: la preferencia vale solo para esta visita.
  }
}
