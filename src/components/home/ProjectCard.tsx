import { Link } from "react-router-dom";
import type { Project } from "../../data/portfolio";
import { useLanguage } from "../../i18n/useLanguage";
import ExternalLink from "../ui/ExternalLink";
import Tags from "../ui/Tags";
import { linkUnderline } from "../ui/styles";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { t, pick } = useLanguage();
  const cover = project.images[0];
  const caseStudyPath = `/projects/${project.slug}`;

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-200 hover:border-[#8b4248] motion-reduce:transition-none">
      {cover ? (
        // Marco fijo 16:9 con la captura completa dentro: nunca se recorta ni se deforma.
        <div className="relative aspect-video w-full overflow-hidden border-b border-line bg-canvas">
          <img
            src={cover.src}
            alt={pick(cover.alt)}
            width={cover.width}
            height={cover.height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 m-auto h-full w-full p-3 object-contain"
          />
        </div>
      ) : (
        <div
          role="img"
          aria-label={t.projects.pendingImage}
          className="flex aspect-video w-full items-center justify-center border-b border-line bg-[linear-gradient(135deg,#1b1e25,#12151b)]"
        >
          <span className="rounded-md border border-dashed border-[#3a414d] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-muted">
            {t.projects.pendingImage}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-accentSoft">{pick(project.category)}</p>

        <h3 className="font-heading text-2xl font-bold leading-tight tracking-tight text-ink">
          <Link to={caseStudyPath} className={`${linkUnderline} text-ink`}>
            {project.name}
          </Link>
        </h3>

        <p className="text-[15px] leading-relaxed text-muted">{pick(project.summary)}</p>

        <Tags items={project.stack} />

        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-sm font-semibold">
          <Link to={caseStudyPath} className={`${linkUnderline} text-accentSoft`}>
            {t.projects.viewCase} →
          </Link>
          {project.demo && (
            <ExternalLink href={project.demo} className={`${linkUnderline} text-ink`}>
              {t.projects.demo}
            </ExternalLink>
          )}
          {project.repo && (
            <ExternalLink href={project.repo} className={`${linkUnderline} text-ink`}>
              {t.projects.repo}
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}
