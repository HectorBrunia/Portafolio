import { motion, useReducedMotion } from "framer-motion";
import { AVAILABLE_FOR_WORK, PERSON } from "../../data/portfolio";
import { useLanguage } from "../../i18n/useLanguage";
import ExternalLink from "../ui/ExternalLink";
import { buttonPrimary, buttonSecondary, container } from "../ui/styles";

export default function Hero() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-title"
      className={`${container} grid gap-10 pb-12 pt-10 md:pt-14 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16`}
    >
      <div>
        {AVAILABLE_FOR_WORK && (
          <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#b2b9c5]">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-success shadow-[0_0_12px_#4ade8060]"
            />
            {t.hero.available}
          </p>
        )}

        <p className="mt-7 text-lg text-[#d5d9e0]">{t.hero.hello}</p>

        <h1
          id="hero-title"
          className="mt-1 font-heading text-[clamp(2.75rem,5.3vw,4.8rem)] font-bold leading-[1.04] tracking-[-0.045em] text-ink"
        >
          {t.hero.titleLead}
          <br />
          {t.hero.titlePre}
          <em className="not-italic text-accentSoft">{t.hero.titleEm}</em>
        </h1>

        <p className="mt-5 text-lg font-semibold text-ink">
          {t.hero.role}
          <span aria-hidden="true" className="px-2 text-accent">
            /
          </span>
          {t.hero.roleAi}
        </p>

        <p className="mt-4 max-w-xl text-[17px] text-muted">{t.hero.lead}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="/#proyectos" className={buttonPrimary}>
            {t.hero.ctaProjects} <span aria-hidden="true">↘</span>
          </a>
          <a href={PERSON.cvHref} download={PERSON.cvDownloadName} className={buttonSecondary}>
            <span aria-hidden="true">↓</span> {t.hero.ctaCv}
          </a>
        </div>

        <nav aria-label={t.hero.links} className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
          <ExternalLink href={PERSON.linkedin} className="rounded-sm underline-offset-4 hover:text-accentSoft hover:underline">
            {t.hero.linkedin}
          </ExternalLink>
          <span aria-hidden="true">·</span>
          <ExternalLink href={PERSON.github} className="rounded-sm underline-offset-4 hover:text-accentSoft hover:underline">
            {t.hero.github}
          </ExternalLink>
          <span aria-hidden="true">·</span>
          <a href="/#contacto" className="rounded-sm underline-offset-4 hover:text-accentSoft hover:underline">
            {t.hero.contact}
          </a>
        </nav>
      </div>

      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="hero-art h-[200px] md:h-[300px] lg:h-[380px]"
      >
        <img
          src="/images/portrait.webp"
          alt=""
          width={800}
          height={800}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <p className="absolute left-4 right-4 top-4 z-10 font-mono text-[10px] uppercase tracking-wider text-[#e5e7eb] [text-shadow:0_1px_6px_#000]">
          {t.hero.artTop}
        </p>
        <p className="absolute bottom-4 left-4 right-4 z-10 flex justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[#e5e7eb] [text-shadow:0_1px_6px_#000]">
          <span>{t.hero.artBottom}</span>
          <span>{t.hero.artLocation}</span>
        </p>
      </motion.div>
    </section>
  );
}
