import { PERSON } from "../../data/portfolio";
import { useLanguage } from "../../i18n/useLanguage";
import { container, linkUnderline } from "../ui/styles";
import ExternalLink from "../ui/ExternalLink";

export default function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer aria-label={t.footer.label} className="border-t border-line">
      <div
        className={`${container} flex flex-col gap-4 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between`}
      >
        <p>
          <span className="font-mono text-xs uppercase tracking-wider">HB. / Portafolio</span>
          <span className="mx-2" aria-hidden="true">·</span>
          {t.footer.rights} {new Date().getFullYear()}
        </p>
        <nav aria-label={t.footer.links} className="flex flex-wrap gap-x-6 gap-y-2">
          <ExternalLink href={PERSON.github} className={`${linkUnderline} hover:text-ink`}>
            {t.hero.github}
          </ExternalLink>
          <ExternalLink href={PERSON.linkedin} className={`${linkUnderline} hover:text-ink`}>
            {t.hero.linkedin}
          </ExternalLink>
          <a href={`mailto:${PERSON.email}`} className={`${linkUnderline} hover:text-ink`}>
            {t.contact.emailLabel}
          </a>
        </nav>
      </div>
    </footer>
  );
}
