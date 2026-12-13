import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, MapPin, Clock, Briefcase, ChevronDown, Menu, X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { useBookingModal } from '../context/BookingModalContext';

export const Navbar: React.FC = () => {
  const { openBooking } = useBookingModal();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const isServiceActive = [
    '/local-rentals',
    '/hourly-rentals',
    '/outstation-cabs',
    '/tour-packages',
    '/airport-cabs',
    '/corporate-travel',
  ].includes(pathname);

  const serviceLinks = [
    { label: 'Local Hourly Rentals (4–12 Hrs)', to: '/local-rentals' },
    { label: 'Outstation One-Way & Round Trips', to: '/outstation-cabs' },
    { label: 'Airport Taxi (VGA & RGIA)', to: '/airport-cabs' },
    { label: 'Corporate Cab Service', to: '/corporate-travel' },
  ];

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all whitespace-nowrap ${
      isActive
        ? 'bg-[#0E1E36] text-white shadow-xs'
        : 'text-slate-600 hover:text-[#0E223D] hover:bg-slate-100'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-xs">
      {/* Top Dark Navy Info Strip */}
      <div className="bg-[#0F2137] text-slate-200 text-[11px] sm:text-xs py-2 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#F06418]" />
              <span>Vijayawada, Guntur, Hyderabad</span>
            </span>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-bold text-white hover:text-[#F06418] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#F06418]" />
              <span>{BRAND.phoneDisplay}</span>
            </a>
          </div>
          <div className="hidden sm:flex items-center gap-5 font-medium">
            <span className="inline-flex items-center gap-1.5 text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Live &amp; taking bookings</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Available 24/7</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[70px] flex items-center justify-between gap-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src={BRAND.logo}
              alt={BRAND.name}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl object-contain bg-white border border-slate-200/80 shadow-xs p-0.5"
            />
            <div className="leading-tight">
              <div className="font-display text-sm sm:text-base font-extrabold tracking-tight text-[#0E223D] uppercase">
                {BRAND.name}
              </div>
              <div className="text-[10px] font-bold tracking-[0.14em] text-[#F06418] uppercase">
                {BRAND.tagline}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Pills */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-all ${
                  isServiceActive
                    ? 'bg-[#0E1E36] text-white'
                    : 'text-slate-600 hover:text-[#0E223D] hover:bg-slate-100'
                }`}
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 pt-2 w-64 z-50">
                  <div className="bg-white rounded-2xl border border-slate-100 shadow-xl py-2">
                    {serviceLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setServicesOpen(false)}
                        className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-orange-50 hover:text-[#F06418]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/tariff" className={navLinkClass}>
              Tariff
            </NavLink>
            <NavLink to="/fleet" className={navLinkClass}>
              Fleet
            </NavLink>
            <NavLink to="/bus-and-mini-bus" className={navLinkClass}>
              Bus &amp; Mini Bus
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Desktop Right Call + WhatsApp + Book Now */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="inline-flex items-center gap-2 pr-2 text-xs font-extrabold text-[#0E223D] hover:text-[#F06418] transition-colors"
            >
              <span className="w-8 h-8 rounded-full bg-orange-50 text-[#F06418] flex items-center justify-center">
                <Phone className="w-3.5 h-3.5" />
              </span>
              <span>93935 91444</span>
            </a>

            <a
              href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to enquire about a ride.`)}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-full border border-slate-300 hover:border-emerald-500 text-xs font-bold text-[#0E223D] inline-flex items-center gap-1.5 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => openBooking()}
              className="px-5 py-2 rounded-full bg-[#F06418] hover:bg-[#DC530A] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Book Now</span>
            </button>
          </div>

          {/* Mobile Buttons */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-3 py-1.5 rounded-full bg-[#008a00] text-white text-xs font-extrabold inline-flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5 fill-white" />
              <span>Call</span>
            </a>
            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-xl border border-slate-200 text-[#0E223D] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2 shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Home', to: '/' },
              { label: 'Local Rentals', to: '/local-rentals' },
              { label: 'Outstation Cabs', to: '/outstation-cabs' },
              { label: 'Airport Cabs', to: '/airport-cabs' },
              { label: 'Corporate Travel', to: '/corporate-travel' },
              { label: 'Tariff', to: '/tariff' },
              { label: 'Fleet', to: '/fleet' },
              { label: 'Bus & Mini Bus', to: '/bus-and-mini-bus' },
              { label: 'About', to: '/about' },
              { label: 'Contact', to: '/contact' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-xl text-xs font-bold text-center ${
                    isActive ? 'bg-[#0E1E36] text-white' : 'bg-slate-50 text-[#0E223D]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openBooking();
              }}
              className="flex-1 py-2.5 rounded-full bg-[#F06418] text-white font-bold text-xs cursor-pointer"
            >
              Book Now
            </button>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="flex-1 py-2.5 rounded-full bg-[#008a00] text-white font-bold text-xs text-center"
            >
              {BRAND.phoneDigitsZero}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
