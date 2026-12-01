import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { FEATURED_PROJECTS, type FeaturedProject } from "../data/portfolio";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n/useLanguage";
import ExternalLink from "../components/ui/ExternalLink";
import Tags from "../components/ui/Tags";
import { buttonPrimary, buttonSecondary, container, linkUnderline } from "../components/ui/styles";
import NotFoundPage from "./NotFoundPage";

// Resuelve la ruta /projects/:slug. Si el proyecto no existe, muestra la página 404.
export function ProjectRoute() {
  const { slug } = useParams();
  const project = FEATURED_PROJECTS.find((item) => item.slug === slug);

  return project ? <ProjectPage project={project} /> : <NotFoundPage />;
}

function Panel({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-xl border border-line bg-surface p-6 md:p-7 ${className}`}>
      <h2 className="font-heading text-xl font-bold leading-snug text-ink">{title}</h2>
      <div className="mt-3 text-[15px] leading-relaxed text-muted">{children}</div>
    </section>
  );
}

function ProjectPage({ project }: { project: FeaturedProject }) {
  const { t, pick } = useLanguage();
  const { caseStudy } = project;
  const { architecture } = caseStudy;
  const summary = pick(project.summary);

  useDocumentMeta({
    title: t.meta.projectTitle(project.name),
    description: summary,
    path: `/projects/${project.slug}`,
  });

  const otherProjects = FEATURED_PROJECTS.filter((item) => item.slug !== project.slug);

  return (
    <article className={`${container} py-12 md:py-16`}>
      <Link to="/#proyectos" className={`${linkUnderline} text-sm font-semibold text-accentSoft`}>
        ← {t.case.back}
      </Link>

      <header className="mt-8 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-wider text-accentSoft">{pick(project.category)}</p>
        <h1 className="mt-3 font-heading text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.05] tracking-tight text-ink">
          {project.name}
          <span aria-hidden="true" className="text-accent">
            .
          </span>
        </h1>
        <p className="mt-5 text-lg text-muted">{summary}</p>

        {(project.demo || project.repo) && (
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            {project.demo && (
              <ExternalLink href={project.demo} className={buttonPrimary}>
                {t.projects.demo}
              </ExternalLink>
            )}
            {project.repo && (
              <ExternalLink href={project.repo} className={buttonSecondary}>
                {t.projects.repo}
              </ExternalLink>
            )}
          </div>
        )}
      </header>

      <dl className="mt-12 grid gap-6 border-y border-line py-6 md:grid-cols-3">
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{t.case.role}</dt>
          <dd className="mt-2 font-semibold text-ink">{pick(project.role)}</dd>
        </div>
        {project.period && (
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{t.case.period}</dt>
            <dd className="mt-2 font-semibold text-ink">{pick(project.period)}</dd>
          </div>
        )}
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{t.case.stack}</dt>
          <dd className="mt-2">
            <Tags items={project.stack} />
          </dd>
        </div>
      </dl>

      <section aria-labelledby="gallery-title" className="mt-12">
        <h2 id="gallery-title" className="font-heading text-xl font-bold text-ink">
          {t.case.gallery}
        </h2>
        {project.images.length > 0 ? (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {project.images.map((image) => (
              // Altura automática: cada captura conserva su proporción original.
              <img
                key={image.src}
                src={image.src}
                alt={pick(image.alt)}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-xl border border-line bg-canvas"
              />
            ))}
          </div>
        ) : (
          <div
            role="img"
            aria-label={t.projects.pendingImage}
            className="mt-5 flex aspect-video w-full items-center justify-center rounded-xl border border-line bg-[linear-gradient(135deg,#1b1e25,#12151b)]"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{t.projects.pendingImage}</span>
          </div>
        )}
      </section>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Panel title={t.case.problem}>
          <p>{pick(caseStudy.problem)}</p>
        </Panel>
        <Panel title={t.case.contribution}>
          <p>{pick(caseStudy.contribution)}</p>
        </Panel>
        <Panel title={t.case.decisions} className="md:col-span-2">
          <ul className="list-disc space-y-2 pl-5 text-[#c5cbd5] marker:text-accent">
            {caseStudy.decisions.map((decision) => (
              <li key={decision.es}>{pick(decision)}</li>
            ))}
          </ul>
        </Panel>
        {architecture && (
          <Panel title={t.case.architecture} className="md:col-span-2">
            <ul className="flex flex-wrap items-center gap-2" aria-label={t.case.architecture}>
              {architecture.nodes.map((node, index) => (
                <li key={node} className="flex items-center gap-2">
                  <span className="rounded-md border border-[#694047] px-3 py-2 text-sm text-accentSoft">{node}</span>
                  {index < architecture.nodes.length - 1 && (
                    <span aria-hidden="true" className="text-muted">
                      →
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm">{pick(architecture.note)}</p>
          </Panel>
        )}
        <Panel title={t.case.results} className="md:col-span-2">
          <p>{pick(caseStudy.results)}</p>
        </Panel>
      </div>

      <nav aria-labelledby="next-title" className="mt-16 border-t border-line pt-10">
        <h2 id="next-title" className="font-heading text-xl font-bold text-ink">
          {t.case.next}
        </h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {otherProjects.map((item) => (
            <li key={item.slug}>
              <Link
                to={`/projects/${item.slug}`}
                className="flex h-full flex-col rounded-xl border border-line bg-surface p-5 transition-colors duration-200 hover:border-[#8b4248]"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-accentSoft">
                  {pick(item.category)}
                </span>
                <span className="mt-2 font-heading text-lg font-bold text-ink">{item.name}</span>
                <span className="mt-auto pt-4 text-sm font-semibold text-muted">{t.projects.viewCase} →</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/#proyectos" className={`${linkUnderline} mt-6 inline-block text-sm font-semibold text-accentSoft`}>
          {t.case.allProjects}
        </Link>
      </nav>
    </article>
  );
}
