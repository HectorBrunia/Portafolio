import { Route, Routes } from "react-router-dom";
import SiteHeader from "./components/layout/SiteHeader";
import SiteFooter from "./components/layout/SiteFooter";
import ScrollManager from "./components/layout/ScrollManager";
import HomePage from "./pages/HomePage";
import { ProjectRoute } from "./pages/ProjectPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useLanguage } from "./i18n/useLanguage";

export default function App() {
  const { t } = useLanguage();

  return (
    <>
      <a href="#main" className="skip-link">
        {t.nav.skip}
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectRoute />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
      <ScrollManager />
    </>
  );
}
