import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Menu, Phone, X } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { POPULAR_ROUTE_SPECS } from '../data/popularRoutesData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HomeTwoHeaderProps {
  variant?: 'dark' | 'light';
  onBookClick?: () => void;
}

export const HomeTwoLogo: React.FC<{ darkText?: boolean }> = ({ darkText = false }) => (
  <Link to="/" className="inline-flex items-center gap-3 group">
    <div className="w-10 h-10 rounded-xl bg-[#0B1C38] border border-white/10 flex items-center justify-center shadow-inner shrink-0">
      <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M16 5L6.5 26M16 5L25.5 26"
          stroke="#F36F21"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M16 11.5V14.5M16 18V21M16 24.5V26.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
    <div className="leading-none">
      <div
        className={`text-[19px] font-extrabold tracking-tight ${
          darkText ? 'text-[#08172E]' : 'text-white'
        }`}
      >
        Amaravathi
      </div>
      <div className="text-[10px] font-bold tracking-[0.22em] text-[#D95B16] uppercase mt-1">
        CAR TRAVELS
      </div>
    </div>
  </Link>
);

export const HomeTwoHeader: React.FC<HomeTwoHeaderProps> = ({
  variant = 'dark',
  onBookClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isLight = variant === 'light';

  const drawerLinks = [
    { label: 'Home (Main)', to: '/' },
    { label: 'Home 1 (Classic)', to: '/home' },
    { label: 'Our Fleet', to: '/fleet' },
    { label: 'Tariff & Fixed Rates', to: '/tariff' },
    { label: 'Outstation Cabs', to: '/outstation-cabs' },
    { label: 'Local Hourly Rentals', to: '/local-rentals' },
    { label: 'Airport Taxis (VGA & RGIA)', to: '/airport-cabs' },
    { label: 'Bus, Urbania & Mini Bus', to: '/bus-and-mini-bus' },
    { label: 'Vehicles Gallery', to: '/gallery' },
    { label: 'About Us', to: '/about' },
    { label: 'FAQs', to: '/faqs' },
    { label: 'Contact Us', to: '/contact' },
  ];

  const handleBookClick = () => {
    setMobileMenuOpen(false);
    if (onBookClick) {
      onBookClick();
      return;
    }
    const el = document.getElementById('book-ride-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md border-b ${
        isLight
          ? 'bg-white/95 border-slate-200 text-[#08172E]'
          : 'bg-[#081529]/95 border-white/10 text-white'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <HomeTwoLogo darkText={isLight} />

        {/* Desktop Navigation */}
        <nav
          className={`hidden lg:flex items-center gap-6 text-[14px] font-semibold ${
            isLight ? 'text-slate-600' : 'text-slate-300'
          }`}
        >
          <Link
            to="/"
            className={isLight ? 'hover:text-[#08172E] transition-colors' : 'hover:text-white transition-colors'}
          >
            Home
          </Link>
          <Link
            to="/home"
            className={isLight ? 'hover:text-[#08172E] transition-colors' : 'hover:text-white transition-colors'}
          >
            Home 1
          </Link>
          <Link
            to="/outstation-cabs"
            className={isLight ? 'hover:text-[#08172E] transition-colors' : 'hover:text-white transition-colors'}
          >
            Routes
          </Link>
          <Link
            to="/fleet"
            className={isLight ? 'hover:text-[#08172E] transition-colors' : 'hover:text-white transition-colors'}
          >
            Vehicles
          </Link>
          <Link
            to="/about"
            className={isLight ? 'hover:text-[#08172E] transition-colors' : 'hover:text-white transition-colors'}
          >
            About
          </Link>
          <Link
            to="/faqs"
            className={isLight ? 'hover:text-[#08172E] transition-colors' : 'hover:text-white transition-colors'}
          >
            FAQs
          </Link>
          <Link
            to="/contact"
            className={isLight ? 'hover:text-[#08172E] transition-colors' : 'hover:text-white transition-colors'}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop Quick Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className={`px-4 py-2 rounded-xl border text-[13px] font-bold inline-flex items-center gap-2 transition-colors ${
              isLight
                ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-[#08172E]'
                : 'bg-white/[0.07] hover:bg-white/[0.13] border-white/15 text-white'
            }`}
          >
            <Phone className="w-3.5 h-3.5 text-[#F36F21]" />
            <span>{BRAND.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={handleBookClick}
            className="px-4 py-2 rounded-xl bg-[#F36F21] hover:bg-[#df6016] text-white text-[13px] font-bold cursor-pointer shadow-sm transition-colors"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className={`lg:hidden p-2 -mr-1 rounded-xl cursor-pointer transition-colors ${
            isLight
              ? 'text-[#08172E] hover:bg-slate-100'
              : 'text-white hover:bg-white/10'
          }`}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#081529] text-white border-t border-white/10 px-4 py-5 space-y-5 max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2.5 text-sm font-semibold">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-xl bg-white/[0.08] text-white hover:bg-white/15"
            >
              Home
            </Link>
            <button
              type="button"
              onClick={handleBookClick}
              className="px-3.5 py-2.5 rounded-xl bg-[#F36F21] text-white text-left font-bold cursor-pointer"
            >
              Book Ride
            </button>
            <Link
              to="/#h2-routes"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-xl bg-white/[0.06] text-white hover:bg-white/10"
            >
              Popular Routes
            </Link>
            <Link
              to="/#h2-vehicles"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-xl bg-white/[0.06] text-white hover:bg-white/10"
            >
              Our Vehicles
            </Link>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F36F21]">
              All Website Pages
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {drawerLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export const HomeTwoFooter: React.FC = () => {
  const footerRoutes = POPULAR_ROUTE_SPECS.filter(
    (r) => r.slug !== 'hourly-local-packages' && r.slug !== 'airport-transfer-cabs'
  ).slice(0, 7);

  return (
    <footer className="bg-[#081529] text-white pt-12 pb-10 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="space-y-3">
          <HomeTwoLogo />
          <p className="text-[14px] text-slate-300 leading-relaxed pt-1">
            Car Rentals &amp; Outstation Cabs from Vijayawada, Guntur &amp; Hyderabad
          </p>
        </div>

        {/* Popular Routes Column */}
        <div className="space-y-3.5">
          <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-white">
            POPULAR ROUTES
          </h3>
          <ul className="space-y-2.5 text-[14px] text-slate-300">
            {footerRoutes.map((r) => (
              <li key={r.slug}>
                <Link to={`/routes/${r.slug}`} className="hover:text-white transition-colors">
                  {r.shortFrom} to {r.shortTo} cab
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/outstation-cabs"
                className="font-bold text-[#F36F21] hover:underline inline-flex items-center gap-1"
              >
                <span>All routes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-3.5">
          <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-white">
            QUICK LINKS
          </h3>
          <ul className="space-y-2.5 text-[14px] text-slate-300">
            {[
              { label: 'Home (Classic)', to: '/home' },
              { label: 'Car Rentals in Vijayawada', to: '/local-rentals' },
              { label: 'Outstation Cabs in Vijayawada', to: '/outstation-cabs' },
              { label: 'Gallery', to: '/gallery' },
              { label: 'Airport Taxi Vijayawada (VGA)', to: '/airport-cabs' },
              { label: 'Car with Driver Vijayawada', to: '/fleet' },
              { label: 'Innova Crysta for Rent', to: '/car-rental?car=innova-crysta' },
              { label: 'Force Urbania & Mini Bus', to: '/bus-and-mini-bus' },
              { label: 'Tariff & Fixed Rates', to: '/tariff' },
              { label: 'Privacy Policy', to: '/privacy-policy' },
            ].map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Column */}
        <div className="space-y-3.5">
          <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-white">
            CONTACT
          </h3>
          <ul className="space-y-3 text-[14px] text-slate-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#F36F21] shrink-0 mt-1" />
              <span>{BRAND.headOffice.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#F36F21] shrink-0 mt-1" />
              <div className="space-y-0.5">
                <a href={`tel:${BRAND.phoneRaw}`} className="block hover:text-white">
                  {BRAND.phoneDisplay}
                </a>
                <a href={`tel:${BRAND.phoneRaw}`} className="block hover:text-white">
                  {BRAND.phoneDigitsZero}
                </a>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <WhatsAppIcon className="w-4 h-4 text-[#F36F21] shrink-0" />
              <a
                href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a cab.`)}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                WhatsApp {BRAND.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-white/10 text-xs text-slate-400 flex flex-wrap items-center justify-between gap-3">
        <span>
          © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
        </span>
        <span>Vijayawada • Amaravati • Guntur • Hyderabad</span>
      </div>
    </footer>
  );
};

export const HomeTwoMobileBar: React.FC<{
  onBookClick: () => void;
  whatsappMessage?: string;
}> = ({
  onBookClick,
  whatsappMessage = `Hello ${BRAND.name}, I would like to book a cab.`,
}) => (
  <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] grid grid-cols-3 h-16">
    <a
      href={`tel:${BRAND.phoneRaw}`}
      className="flex flex-col items-center justify-center gap-1 text-[#08172E] hover:bg-slate-50 transition-colors"
    >
      <Phone className="w-5 h-5" />
      <span className="text-[12px] font-bold">Call</span>
    </a>

    <a
      href={buildWhatsAppUrl(whatsappMessage)}
      target="_blank"
      rel="noreferrer"
      className="flex flex-col items-center justify-center gap-1 text-[#22B14C] hover:bg-emerald-50/50 transition-colors border-l border-slate-100"
    >
      <WhatsAppIcon className="w-5 h-5" />
      <span className="text-[12px] font-bold">WhatsApp</span>
    </a>

    <button
      type="button"
      onClick={onBookClick}
      className="flex flex-col items-center justify-center gap-1 bg-[#F36F21] hover:bg-[#e16015] text-white cursor-pointer transition-colors"
    >
      <Calendar className="w-5 h-5" />
      <span className="text-[12px] font-bold">Book Now</span>
    </button>
  </div>
);
