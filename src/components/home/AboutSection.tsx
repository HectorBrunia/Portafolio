import { EDUCATION } from "../../data/portfolio";
import { useLanguage } from "../../i18n/useLanguage";
import { sectionSpacing } from "../ui/styles";

export default function AboutSection() {
  const { t, pick } = useLanguage();

  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-title"
      className={`${sectionSpacing} grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16`}
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-accentSoft">{t.about.kicker}</p>
        <h2 id="sobre-mi-title" className="mt-2 font-heading text-[2rem] font-bold leading-tight tracking-tight text-ink md:text-[2.7rem]">
          {t.about.title}
          <span aria-hidden="true" className="text-accent">
            .
          </span>
        </h2>
        {t.about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="mt-4 max-w-prose text-muted">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="rounded-xl border border-line bg-surface p-6 md:p-8">
        <p className="font-mono text-xs uppercase tracking-wider text-accentSoft">{t.about.educationLabel}</p>
        <ul className="mt-5 space-y-6">
          {EDUCATION.map((item) => (
            <li key={item.org + item.period} className="border-l border-accent pl-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {pick(item.kind)} · {item.period}
              </p>
              <h3 className="mt-1 font-heading text-lg font-bold leading-snug text-ink">{pick(item.title)}</h3>
              <p className="mt-1 text-sm text-muted">{item.org}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
