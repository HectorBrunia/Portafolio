import { EXPERIENCE } from "../../data/portfolio";
import { useLanguage } from "../../i18n/useLanguage";
import SectionHeading from "../ui/SectionHeading";
import { sectionSpacing } from "../ui/styles";

export default function ExperienceSection() {
  const { t, pick } = useLanguage();

  return (
    <section id="experiencia" aria-labelledby="experiencia-title" className={sectionSpacing}>
      <SectionHeading
        id="experiencia-title"
        kicker={t.experience.kicker}
        title={t.experience.title}
        intro={t.experience.intro}
      />

      <ol className="border-t border-line">
        {EXPERIENCE.map((item) => (
          <li
            key={item.org}
            className="grid gap-3 border-b border-line py-6 md:grid-cols-[220px_1fr] md:gap-8"
          >
            <p className="pt-1 font-mono text-xs uppercase tracking-wider text-muted">{pick(item.period)}</p>
            <div>
              <h3 className="font-heading text-xl font-bold text-ink">
                {pick(item.role)}
                <span className="font-normal text-muted"> · {pick(item.kind)}</span>
              </h3>
              <p className="mt-1 font-semibold text-accentSoft">{item.org}</p>
              <p className="mt-2 text-muted">{pick(item.description)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
