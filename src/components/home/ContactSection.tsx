import { useState } from "react";
import { PERSON } from "../../data/portfolio";
import { useLanguage } from "../../i18n/useLanguage";
import ExternalLink from "../ui/ExternalLink";
import { buttonPrimary, buttonSecondary, linkUnderline, sectionSpacing } from "../ui/styles";
import ContactForm from "./ContactForm";

type CopyState = "idle" | "copied" | "error";

export default function ContactSection() {
  const { t } = useLanguage();
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  };

  return (
    <section id="contacto" aria-labelledby="contacto-title" className={sectionSpacing}>
      <div className="grid gap-12 rounded-xl border border-[#5b3037] bg-[radial-gradient(ellipse_at_100%_0,#432127,#17141a_55%)] p-6 md:p-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accentSoft">{t.contact.kicker}</p>
          <h2 id="contacto-title" className="mt-2 font-heading text-[2rem] font-bold leading-tight tracking-tight text-ink md:text-[2.7rem]">
            {t.contact.title}
            <span aria-hidden="true" className="text-accent">
              .
            </span>
          </h2>
          <p className="mt-3 text-muted">{t.contact.intro}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${PERSON.email}`} className={buttonPrimary}>
              {t.contact.mailCta}
            </a>
            <a href={PERSON.cvHref} download={PERSON.cvDownloadName} className={buttonSecondary}>
              <span aria-hidden="true">↓</span> {t.contact.downloadCv}
            </a>
          </div>

          <div className="mt-8 border-t border-[#3d2a2f] pt-6">
            <p className="text-sm text-muted">{t.contact.emailLabel}</p>
            <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center">
              <span className="break-all font-semibold text-ink">{PERSON.email}</span>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-11 items-center rounded-md border border-[#414752] px-4 text-sm font-semibold text-ink transition-colors duration-200 hover:border-accentSoft hover:text-accentSoft"
              >
                {t.contact.copy}
              </button>
            </div>
            <p role="status" aria-live="polite" className="mt-2 min-h-5 text-sm">
              {copyState === "copied" && <span className="text-success">{t.contact.copied}</span>}
              {copyState === "error" && <span className="text-accentSoft">{t.contact.copyFailed}</span>}
            </p>
          </div>

          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <li>
              <ExternalLink href={PERSON.linkedin} className={`${linkUnderline} text-ink`}>
                {t.hero.linkedin}
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={PERSON.github} className={`${linkUnderline} text-ink`}>
                {t.hero.github}
              </ExternalLink>
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
