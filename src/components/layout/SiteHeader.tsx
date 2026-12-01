import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NAV_SECTION_IDS, PERSON } from "../../data/portfolio";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useLanguage } from "../../i18n/useLanguage";
import { container, linkUnderline } from "../ui/styles";
import LanguageSwitcher from "./LanguageSwitcher";

const NAV_ITEMS = [
  { id: "proyectos", key: "projects" },
  { id: "experiencia", key: "experience" },
  { id: "stack", key: "stack" },
  { id: "sobre-mi", key: "about" },
] as const;

export default function SiteHeader() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const activeSection = useActiveSection(NAV_SECTION_IDS);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Menú móvil: Escape lo cierra y devuelve el foco al botón; al abrir, el foco pasa al primer enlace.
  useEffect(() => {
    if (!open) return;

    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <div className={`${container} flex h-16 items-center justify-between gap-4`}>
        <Link
          to="/"
          onClick={closeMenu}
          aria-label={`${t.nav.home} · ${PERSON.name}`}
          className="rounded-sm font-heading text-2xl font-bold tracking-tight text-ink"
        >
          HB<span className="text-accent">.</span>
        </Link>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#414752] px-3 text-sm font-semibold text-ink md:hidden"
        >
          <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          {open ? t.nav.closeMenu : t.nav.openMenu}
        </button>

        <nav
          id="site-nav"
          aria-label={t.nav.label}
          ref={panelRef}
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-16 flex-col gap-1 border-b border-line bg-canvas px-4 py-4 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}
        >
          {NAV_ITEMS.map((item) => {
            const current = isHome && activeSection === item.id;
            return (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                onClick={closeMenu}
                aria-current={current ? "location" : undefined}
                className={`${linkUnderline} flex min-h-11 items-center text-sm font-medium transition-colors duration-200 md:min-h-0 ${
                  current ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {t.nav[item.key]}
              </Link>
            );
          })}

          <div className="mt-2 flex items-center gap-3 md:mt-0">
            <a
              href={PERSON.cvHref}
              download={PERSON.cvDownloadName}
              onClick={closeMenu}
              className="inline-flex min-h-11 items-center rounded-md border border-[#414752] px-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-accentSoft hover:text-accentSoft"
            >
              {t.nav.cv} <span aria-hidden="true" className="ml-1">↓</span>
            </a>
            <LanguageSwitcher />
          </div>
        </nav>
      </div>
    </header>
  );
}
