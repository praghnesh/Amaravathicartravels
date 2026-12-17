import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { QuickBookingModal } from './components/QuickBookingModal';
import { BookingModalProvider } from './context/BookingModalContext';
import { HomePage } from './pages/HomePage';

const LocalRentalsPage = lazy(() =>
  import('./pages/LocalRentalsPage').then((m) => ({ default: m.LocalRentalsPage }))
);
const OutstationCabsPage = lazy(() =>
  import('./pages/OutstationCabsPage').then((m) => ({ default: m.OutstationCabsPage }))
);
const AirportCabsPage = lazy(() =>
  import('./pages/AirportCabsPage').then((m) => ({ default: m.AirportCabsPage }))
);
const CorporateTravelPage = lazy(() =>
  import('./pages/CorporateTravelPage').then((m) => ({ default: m.CorporateTravelPage }))
);
const FleetPage = lazy(() =>
  import('./pages/FleetPage').then((m) => ({ default: m.FleetPage }))
);
const CarDetailPage = lazy(() =>
  import('./pages/CarDetailPage').then((m) => ({ default: m.CarDetailPage }))
);
const TariffPage = lazy(() =>
  import('./pages/TariffPage').then((m) => ({ default: m.TariffPage }))
);
const BusAndMiniBusPage = lazy(() =>
  import('./pages/BusAndMiniBusPage').then((m) => ({ default: m.BusAndMiniBusPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const FaqsPage = lazy(() =>
  import('./pages/FaqsPage').then((m) => ({ default: m.FaqsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const RouteDetailPage = lazy(() =>
  import('./pages/RouteDetailPage').then((m) => ({ default: m.RouteDetailPage }))
);

const ScrollToTop: React.FC = () => {
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, search, hash]);
  return null;
};

const PageLoader: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
    <div className="w-8 h-8 rounded-full border-4 border-[#001B8E] border-t-transparent animate-spin" />
  </div>
);

export function App(): React.ReactElement {
  const baseUrl = import.meta.env.BASE_URL;
  const basename = baseUrl && baseUrl !== '/' ? baseUrl.replace(/\/$/, '') : undefined;

  return (
    <BookingModalProvider>
      <BrowserRouter basename={basename}>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/home" element={<HomePage />} />
                <Route path="/local-rentals" element={<LocalRentalsPage />} />
                <Route path="/hourly-rentals" element={<LocalRentalsPage />} />
                <Route path="/outstation-cabs" element={<OutstationCabsPage />} />
                <Route path="/tour-packages" element={<OutstationCabsPage />} />
                <Route path="/airport-cabs" element={<AirportCabsPage />} />
                <Route path="/corporate-travel" element={<CorporateTravelPage />} />
                <Route path="/fleet" element={<FleetPage />} />
                <Route path="/car-rental" element={<CarDetailPage />} />
                <Route path="/tariff" element={<TariffPage />} />
                <Route path="/bus-and-mini-bus" element={<BusAndMiniBusPage />} />
                <Route path="/bus-mini-bus" element={<BusAndMiniBusPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/about-us" element={<AboutPage />} />
                <Route path="/why-us" element={<AboutPage />} />
                <Route path="/faqs" element={<FaqsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/routes/:slug" element={<RouteDetailPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <FloatingActions />
          <QuickBookingModal />
        </div>
      </BrowserRouter>
    </BookingModalProvider>
  );
}

export default App;
