import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { QuickBookingModal } from './components/QuickBookingModal';
import { BookingModalProvider } from './context/BookingModalContext';
import { HomeTwoPage } from './pages/HomeTwoPage';

const VijayawadaCarTravelsPage = lazy(() =>
  import('./pages/VijayawadaCarTravelsPage').then((m) => ({
    default: m.VijayawadaCarTravelsPage,
  }))
);
const VijayawadaCarServicesTaxiPage = lazy(() =>
  import('./pages/VijayawadaCarServicesTaxiPage').then((m) => ({
    default: m.VijayawadaCarServicesTaxiPage,
  }))
);

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage }))
);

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

const CLASSIC_PATHS = new Set([
  '/home',
  '/home-one',
  '/local-rentals',
  '/hourly-rentals',
  '/outstation-cabs',
  '/tour-packages',
  '/airport-cabs',
  '/corporate-travel',
  '/fleet',
  '/car-rental',
  '/tariff',
  '/bus-and-mini-bus',
  '/bus-mini-bus',
  '/gallery',
  '/about',
  '/about-us',
  '/why-us',
  '/faqs',
  '/contact',
  '/privacy-policy',
]);

const AppShell: React.FC = () => {
  const { pathname } = useLocation();
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const isClassicLayout = CLASSIC_PATHS.has(normalizedPath);
  const isHomeTwo = !isClassicLayout;

  return (
    <div
      className={`min-h-screen flex flex-col bg-white text-slate-900 font-sans ${!isHomeTwo ? 'pb-16 lg:pb-0' : ''
        }`}
    >
      {!isHomeTwo && <Navbar />}
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomeTwoPage />} />
            <Route path="/home-two" element={<HomeTwoPage />} />
            <Route path="/home2" element={<HomeTwoPage />} />
            <Route
              path="/vijayawada-car-travels"
              element={<VijayawadaCarTravelsPage />}
            />
            <Route
              path="/vijayawada-taxi-services"
              element={<VijayawadaCarServicesTaxiPage />}
            />
            <Route
              path="/vijayawada-car-services"
              element={<VijayawadaCarServicesTaxiPage />}
            />
            <Route
              path="/vijayawada-car-taxi"
              element={<VijayawadaCarServicesTaxiPage />}
            />
            <Route path="/home" element={<HomePage />} />
            <Route path="/home-one" element={<HomePage />} />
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
            <Route path="*" element={<HomeTwoPage />} />
          </Routes>
        </Suspense>
      </main>
      {!isHomeTwo && <Footer />}
      {!isHomeTwo && <FloatingActions />}
      <QuickBookingModal />
    </div>
  );
};

export function App(): React.ReactElement {
  const baseUrl = import.meta.env.BASE_URL;
  const basename = baseUrl && baseUrl !== '/' ? baseUrl.replace(/\/$/, '') : undefined;

  return (
    <BookingModalProvider>
      <BrowserRouter basename={basename}>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </BookingModalProvider>
  );
}

export default App;
