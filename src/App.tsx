import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { WorkPage } from './components/WorkPage';
import { PersonalCanvasPage } from './components/PersonalCanvasPage';
import { ResumePage } from './components/ResumePage';
import { ContactPage } from './components/ContactPage';
import { SectionPage } from './components/SectionPage';
import { findMenuItemByPath } from './data/menuItems';

function parseRouteState(rawUrl?: string): { path: string; bagOpen: boolean; fullUrl: string } {
  const url = rawUrl
    ? new URL(rawUrl, window.location.origin)
    : new URL(window.location.href);
  const rawPath = url.pathname || '/';
  const normalizedPath = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '').toLowerCase();
  if (normalizedPath === '/menu') {
    return { path: '/', bagOpen: true, fullUrl: '/?bag=open' };
  }
  const bagOpen = normalizedPath === '/' && url.searchParams.get('bag') === 'open';
  const fullUrl = bagOpen ? '/?bag=open' : normalizedPath;
  return { path: normalizedPath, bagOpen, fullUrl };
}

export default function App() {
  const [route, setRoute] = useState(() => parseRouteState());

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRouteState());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = useCallback((target: string) => {
    const next = parseRouteState(target);
    const currentFull = `${window.location.pathname || '/'}${window.location.search || ''}`;
    if (currentFull !== next.fullUrl) {
      window.history.pushState({}, '', next.fullUrl);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const isPersonalCanvasRoute =
    route.path === '/canvas' || route.path === '/work/personal-canvas';
  const isResumeRoute =
    route.path === '/experience' || route.path === '/cv' || route.path === '/resume';
  const activeSection = findMenuItemByPath(route.path);

  return (
    <div className="min-h-screen bg-[#F3EEDF] text-[#171717] relative selection:bg-[#F000D8] selection:text-white">
      {/* Editorial Header */}
      <Header
        onOpenMenu={() => navigateTo('/?bag=open')}
        isLightBackdrop={
          !activeSection ||
          isPersonalCanvasRoute ||
          activeSection?.path === '/about' ||
          activeSection?.path === '/services' ||
          activeSection?.path === '/work'
        }
      />

      {/* Active Route View */}
      <main>
        {isPersonalCanvasRoute ? (
          <PersonalCanvasPage onNavigate={navigateTo} />
        ) : isResumeRoute ? (
          <ResumePage onNavigate={navigateTo} />
        ) : activeSection ? (
          activeSection.path === '/about' ? (
            <AboutPage onNavigate={navigateTo} />
          ) : activeSection.path === '/services' ? (
            <ServicesPage onNavigate={navigateTo} />
          ) : activeSection.path === '/work' ? (
            <WorkPage onNavigate={navigateTo} />
          ) : activeSection.path === '/contact' ? (
            <ContactPage onNavigate={navigateTo} />
          ) : (
            <SectionPage
              section={activeSection}
              onNavigate={navigateTo}
              onOpenMenu={() => navigateTo('/?bag=open')}
            />
          )
        ) : (
          <HeroSection
            isBagOpen={route.bagOpen}
            onOpenBag={() => navigateTo('/?bag=open')}
            onCloseBag={() => navigateTo('/')}
            onNavigate={navigateTo}
          />
        )}
      </main>
    </div>
  );
}
