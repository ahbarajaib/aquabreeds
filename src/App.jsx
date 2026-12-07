import BreederReviews from './components/BreederReviews';
import CatalogSection from './components/CatalogSection';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import InfoStrip from './components/InfoStrip';
import OrderingSteps from './components/OrderingSteps';
import UnderwaterCanvas from './components/UnderwaterCanvas';
import { buildWhatsAppUrl } from './data/siteConfig';

export function App() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#04100e] text-[#eef6f1]">
      <UnderwaterCanvas />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.14),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(20,184,166,0.09),_transparent_55%)]" />

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-8 lg:px-10 lg:py-12">
        <Header />
        <HeroSection whatsappUrl={whatsappUrl} />
        <InfoStrip />
        <CatalogSection whatsappUrl={whatsappUrl} />
        <OrderingSteps />
        <BreederReviews />
      </main>

      <Footer whatsappUrl={whatsappUrl} />
    </div>
  );
}

export default App;
