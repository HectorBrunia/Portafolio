import { LANGS } from "../../i18n/language";
import { useLanguage } from "../../i18n/useLanguage";

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="flex items-center rounded-md border border-[#414752] p-0.5 text-xs font-semibold"
    >
      {LANGS.map((code) => {
        const selected = lang === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={selected}
            onClick={() => setLang(code)}
            className={`min-h-11 min-w-11 rounded px-2.5 transition-colors duration-200 ${
              selected ? "bg-ink text-canvas" : "text-muted hover:text-ink"
            }`}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
