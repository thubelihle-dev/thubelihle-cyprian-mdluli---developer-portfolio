import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { portfolioProjects } from './data/projects';
import { useRouter } from './hooks/useRouter';
import { useTheme } from './hooks/useTheme';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { HeroSection } from './sections/HeroSection';
import { JourneySection } from './sections/JourneySection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ServicesSection } from './sections/ServicesSection';
import { SkillsSection } from './sections/SkillsSection';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { route, navigateToSection, navigateToProject, navigateHome } = useRouter();
  const [initialLoaded, setInitialLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setInitialLoaded(true);
    }, 320);
    return () => window.clearTimeout(timer);
  }, []);

  const activeProject =
    route.view === 'project'
      ? portfolioProjects.find((item) => item.slug === route.slug)
      : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfcfe] text-[#14161b] dark:bg-[#10111a] dark:text-[#f8f8f8] transition-colors duration-200">
      {/* Subtle non-blocking top loading progress bar */}
      <div
        aria-hidden="true"
        className={`fixed top-0 left-0 right-0 z-50 h-0.5 ekhaya-spectrum-line transition-opacity duration-300 pointer-events-none ${
          initialLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      />

      <Navbar
        activeSection={route.view === 'home' ? route.sectionId : undefined}
        onNavigateSection={navigateToSection}
        onNavigateHome={navigateHome}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {route.view === 'project' && activeProject ? (
        <ProjectDetailPage
          project={activeProject}
          onBackToProjects={() => navigateToSection('projects')}
        />
      ) : route.view === 'not-found' ? (
        <NotFoundPage requestedPath={route.requestedPath} onReturnHome={navigateHome} />
      ) : (
        <main className="flex-1 animate-reveal">
          <HeroSection
            theme={theme}
            onToggleTheme={toggleTheme}
            onNavigateSection={navigateToSection}
          />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={navigateToProject} />
          <EducationSection />
          <JourneySection />
          <ServicesSection />
          <ContactSection />
        </main>
      )}

      <Footer
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateSection={navigateToSection}
      />
    </div>
  );
}
