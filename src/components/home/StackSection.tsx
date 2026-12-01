import { STACK_GROUPS } from "../../data/portfolio";
import { useLanguage } from "../../i18n/useLanguage";
import SectionHeading from "../ui/SectionHeading";
import Tags from "../ui/Tags";
import { sectionSpacing } from "../ui/styles";

export default function StackSection() {
  const { t, pick } = useLanguage();

  return (
    <section id="stack" aria-labelledby="stack-title" className={sectionSpacing}>
      <SectionHeading id="stack-title" kicker={t.stack.kicker} title={t.stack.title} intro={t.stack.intro} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {STACK_GROUPS.map((group) => (
          <article key={group.icon + group.tags[0]} className="rounded-xl border border-line bg-surface p-6">
            <span aria-hidden="true" className="font-mono text-2xl text-accentSoft">
              {group.icon}
            </span>
            <h3 className="mt-3 font-heading text-xl font-bold text-ink">{pick(group.title)}</h3>
            <div className="mt-4">
              <Tags items={group.tags} />
            </div>
            {group.note && <p className="mt-4 text-sm text-muted">{pick(group.note)}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
