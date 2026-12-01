import { FEATURED_PROJECTS, OTHER_PROJECTS } from "../../data/portfolio";
import { useLanguage } from "../../i18n/useLanguage";
import ExternalLink from "../ui/ExternalLink";
import SectionHeading from "../ui/SectionHeading";
import { linkUnderline, sectionSpacing } from "../ui/styles";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  const { t, pick } = useLanguage();

  return (
    <section id="proyectos" aria-labelledby="proyectos-title" className={sectionSpacing}>
      <SectionHeading
        id="proyectos-title"
        kicker={t.projects.kicker}
        title={t.projects.title}
        intro={t.projects.intro}
      />

      <div className="grid gap-6 md:grid-cols-2">
        {FEATURED_PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="mt-14">
        <h3 className="font-heading text-xl font-bold text-ink">{t.projects.others}</h3>
        <p className="mt-1 text-sm text-muted">{t.projects.othersIntro}</p>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {OTHER_PROJECTS.map((project) => (
            <li key={project.slug} className="flex flex-col gap-3 py-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-semibold text-ink">{project.name}</p>
                <p className="mt-1 text-sm text-muted">{pick(project.summary)}</p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-accentSoft">
                  {pick(project.category)}
                </p>
              </div>
              <div className="flex shrink-0 gap-5 text-sm font-semibold">
                {project.demo && (
                  <ExternalLink href={project.demo} className={`${linkUnderline} text-accentSoft`}>
                    {t.projects.demo}
                  </ExternalLink>
                )}
                {project.repo && (
                  <ExternalLink href={project.repo} className={`${linkUnderline} text-ink`}>
                    {t.projects.repo}
                  </ExternalLink>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
