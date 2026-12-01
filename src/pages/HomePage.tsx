import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useLanguage } from "../i18n/useLanguage";
import Hero from "../components/home/Hero";
import StackSummary from "../components/home/StackSummary";
import ProjectsSection from "../components/home/ProjectsSection";
import ExperienceSection from "../components/home/ExperienceSection";
import StackSection from "../components/home/StackSection";
import AboutSection from "../components/home/AboutSection";
import ContactSection from "../components/home/ContactSection";
import { container } from "../components/ui/styles";

export default function HomePage() {
  const { t } = useLanguage();

  useDocumentMeta({ title: t.meta.homeTitle, description: t.meta.homeDescription, path: "/" });

  return (
    <>
      <div className={container}>
        <Hero />
      </div>
      <StackSummary />
      <div className={container}>
        <ProjectsSection />
        <ExperienceSection />
        <StackSection />
        <AboutSection />
        <ContactSection />
      </div>
    </>
  );
}
