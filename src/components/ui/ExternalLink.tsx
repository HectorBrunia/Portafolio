import type { ReactNode } from "react";
import { useLanguage } from "../../i18n/useLanguage";

interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

// Enlace a un sitio externo: se abre en pestaña nueva y lo anuncia a lectores de pantalla.
export default function ExternalLink({ href, children, className }: ExternalLinkProps) {
  const { t } = useLanguage();

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> {t.projects.newTab}</span>
    </a>
  );
}
