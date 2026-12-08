import { useCallback, useEffect, useMemo, useState } from 'react';
import { portfolioProjects } from '../data/projects';
import { parseAppRoute, type AppRoute } from '../utils/portfolioFilters';

export function useRouter() {
  const knownSlugs = useMemo(() => portfolioProjects.map((p) => p.slug), []);

  const readCurrentRoute = useCallback((): AppRoute => {
    if (typeof window === 'undefined') {
      return { view: 'home' };
    }
    return parseAppRoute(window.location.hash, knownSlugs);
  }, [knownSlugs]);

  const [route, setRoute] = useState<AppRoute>(readCurrentRoute);

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = readCurrentRoute();
      setRoute(nextRoute);

      if (nextRoute.view === 'home' && nextRoute.sectionId) {
        requestAnimationFrame(() => {
          const el = document.getElementById(nextRoute.sectionId!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        });
      } else if (nextRoute.view === 'project' || nextRoute.view === 'not-found') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [readCurrentRoute]);

  const navigateToSection = useCallback((sectionId: string) => {
    if (typeof window === 'undefined') return;
    window.location.hash = `#${sectionId}`;
    requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }, []);

  const navigateToProject = useCallback((slug: string) => {
    if (typeof window === 'undefined') return;
    window.location.hash = `#/project/${slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHome = useCallback(() => {
    if (typeof window === 'undefined') return;
    window.location.hash = '#/';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return {
    route,
    navigateToSection,
    navigateToProject,
    navigateHome,
  };
}
