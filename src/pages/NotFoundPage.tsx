import { Link } from "react-router-dom";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n/useLanguage";
import { buttonPrimary, container } from "../components/ui/styles";

export default function NotFoundPage() {
  const { t } = useLanguage();

  useDocumentMeta({ title: t.meta.notFoundTitle, description: t.meta.notFoundDescription, path: "/" });

  return (
    <section className={`${container} py-24`}>
      <p className="font-mono text-xs uppercase tracking-wider text-accentSoft">404</p>
      <h1 className="mt-3 font-heading text-[2.5rem] font-bold leading-tight tracking-tight text-ink">
        {t.notFound.title}
        <span aria-hidden="true" className="text-accent">
          .
        </span>
      </h1>
      <p className="mt-3 text-muted">{t.notFound.text}</p>
      <Link to="/" className={`${buttonPrimary} mt-8`}>
        {t.notFound.back}
      </Link>
    </section>
  );
}
