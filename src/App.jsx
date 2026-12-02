import { useCallback, useEffect, useState } from 'react';
import BreederReviews from './components/BreederReviews';
import FishDetailPage from './components/FishDetailPage';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import InfoStrip from './components/InfoStrip';
import OrderingSteps from './components/OrderingSteps';
import SpeciesSection from './components/SpeciesSection';
import UnderwaterCanvas from './components/UnderwaterCanvas';
import { buildWhatsAppUrl } from './data/catalog';

function normalizePath(path) {
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

export function App() {
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to) => {
    const target = normalizePath(to);
    if (target === pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', target);
    setPathname(target);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const fishSlug = pathname.startsWith('/fish/') ? pathname.slice('/fish/'.length) : null;
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#04100e] text-[#eef6f1]">
      <UnderwaterCanvas />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.14),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(20,184,166,0.09),_transparent_55%)]" />

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-5 py-8 sm:px-8 lg:py-12">
        <Header onNavigate={navigate} />

        {fishSlug ? (
          <FishDetailPage key={fishSlug} slug={fishSlug} onNavigate={navigate} />
        ) : (
          <>
            <HeroSection whatsappUrl={whatsappUrl} />
            <InfoStrip />
            <SpeciesSection onNavigate={navigate} />
            <OrderingSteps />
            <BreederReviews />
          </>
        )}
      </main>

      <Footer whatsappUrl={whatsappUrl} />
    </div>
  );
}

export default App;
