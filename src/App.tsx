import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageRoute, ROUTE_META } from './data/brand';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ResidentialCommercialPage } from './pages/ResidentialCommercialPage';
import { WorkAboutContactPage } from './pages/WorkAboutContactPage';

function normalizeRoute(pathname: string): PageRoute {
  if (pathname === '/services') return '/services';
  if (pathname === '/residential-commercial') return '/residential-commercial';
  if (pathname === '/work-contact') return '/work-contact';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [selectedAreaSlug, setSelectedAreaSlug] = useState<string | undefined>(
    undefined
  );

  const navigate = useCallback(
    (nextRoute: PageRoute, hash?: string, areaSlug?: string) => {
      if (areaSlug) {
        setSelectedAreaSlug(areaSlug);
      }

      const url = hash ? `${nextRoute}#${hash}` : nextRoute;
      if (window.location.pathname + window.location.hash !== url) {
        window.history.pushState({}, '', url);
      }

      setRoute(nextRoute);

      window.setTimeout(() => {
        if (hash) {
          const target = document.getElementById(hash);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 60);
    },
    []
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keep <title> and meta description synced with the active page
  useEffect(() => {
    const meta = ROUTE_META[route];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [route]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0C0D0F]">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === '/' && (
          <HomePage
            onNavigate={navigate}
            selectedAreaSlug={selectedAreaSlug}
          />
        )}
        {route === '/services' && <ServicesPage onNavigate={navigate} />}
        {route === '/residential-commercial' && (
          <ResidentialCommercialPage onNavigate={navigate} />
        )}
        {route === '/work-contact' && (
          <WorkAboutContactPage preselectedAreaSlug={selectedAreaSlug} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
