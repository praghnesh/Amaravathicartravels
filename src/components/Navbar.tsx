import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Phone, Menu, X, ShieldCheck, MessageCircle, MapPin } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { useBookingModal } from '../context/BookingModalContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/local-rentals', label: 'Local' },
  { to: '/outstation-cabs', label: 'Outstation' },
  { to: '/airport-cabs', label: 'Airport' },
  { to: '/fleet', label: 'Fleet' },
  { to: '/tariff', label: 'Tariff' },
  { to: '/bus-and-mini-bus', label: 'Bus & Mini Bus' },
  { to: '/corporate-travel', label: 'Corporate' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openBooking } = useBookingModal();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-2 xl:px-2.5 py-2 rounded-lg text-xs xl:text-sm font-semibold whitespace-nowrap transition-colors ${
      isActive
        ? 'text-amber-400 bg-white/10'
        : 'text-slate-200 hover:text-amber-300 hover:bg-white/5'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="bg-[#060911] border-b border-white/10 text-xs text-slate-300 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-amber-300 font-medium">
              <MapPin className="w-3.5 h-3.5" />
              {BRAND.hubTagline}
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              GPS-Tracked Cars • Verified Drivers • Transparent Fares
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={buildWhatsAppUrl('Hello Amaravathi Car Travels! I want to book a cab.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp: {BRAND.phoneDisplay}
            </a>
            <span className="text-slate-600">|</span>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-semibold"
            >
              <Phone className="w-3.5 h-3.5" />
              24/7 Helpline: {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <nav className="bg-[#090d16]/95 backdrop-blur-md border-b border-amber-500/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2.5 shrink-0 min-w-0">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-amber-400/70 shrink-0 bg-[#090d16]">
              <img src={BRAND.logo} alt={BRAND.name} className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0">
              <div className="font-display font-extrabold tracking-wide text-sm sm:text-base text-white leading-tight whitespace-nowrap">
                {BRAND.shortName} <span className="text-amber-400">CAR TRAVELS</span>
              </div>
              <div className="text-[10px] tracking-[0.18em] uppercase text-slate-400 font-semibold whitespace-nowrap">
                {BRAND.tagline}
              </div>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-3 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-slate-100 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              Call
            </a>
            <button
              type="button"
              onClick={() => openBooking({ mode: 'outstation' })}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md transition-all cursor-pointer"
            >
              Book Now
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-[#0c1220] border-t border-white/10 px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-100 hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 flex gap-2">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="flex-1 py-2.5 rounded-xl bg-[#008a00] text-white font-black text-xs flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 fill-white" /> {BRAND.phoneDigitsZero}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openBooking({ mode: 'outstation' });
                }}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
