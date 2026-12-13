import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, MessageCircle, ShieldCheck } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#070b14] text-slate-300 border-t border-amber-500/20 pt-14 pb-24 sm:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src={BRAND.logo}
                alt={BRAND.name}
                className="w-11 h-11 rounded-full border-2 border-amber-400/60 object-cover"
              />
              <div>
                <div className="font-display font-extrabold text-base text-white leading-tight">
                  {BRAND.shortName} <span className="text-amber-400">CAR TRAVELS</span>
                </div>
                <div className="text-[11px] uppercase tracking-widest text-slate-400">
                  {BRAND.tagline}
                </div>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {BRAND.heroSubtitle}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              GPS-Tracked • Zero Advance Deposit
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/fleet', label: 'Our Fleet' },
                { to: '/tariff', label: 'Tariff & Pricing' },
                { to: '/bus-and-mini-bus', label: 'Bus & Mini Bus Rentals' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact Us' },
                { to: '/privacy-policy', label: 'Privacy Policy' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-amber-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Our Services
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/local-rentals', label: 'Car Travels in Vijayawada' },
                { to: '/local-rentals', label: 'Local Car Rental (4h / 8h)' },
                { to: '/outstation-cabs', label: 'Outstation Cabs (One-Way & Round)' },
                { to: '/airport-cabs', label: 'Gannavaram & Shamshabad Airport Taxi' },
                { to: '/corporate-travel', label: 'Corporate Cab Booking' },
                { to: '/bus-and-mini-bus', label: 'Force Urbania, Tempo & 40s Bus' },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="hover:text-amber-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Contact Desk (24/7)
            </h3>
            <div className="flex items-start gap-2.5 text-slate-400">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
              <span>{BRAND.headOffice.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <a href={`tel:${BRAND.phoneRaw}`} className="text-white font-bold hover:text-amber-300">
                {BRAND.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <a href={`mailto:${BRAND.email}`} className="text-slate-300 hover:text-amber-300 break-all">
                {BRAND.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-emerald-400 text-xs font-semibold">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              {BRAND.headOffice.hours}
            </div>
            <a
              href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a cab.`)}
              target="_blank"
              rel="noreferrer"
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved. (Vijayawada • Amaravati • Guntur • Hyderabad)</p>
          <p>{BRAND.tagline} • Verified Drivers &amp; Transparent Pricing</p>
        </div>
      </div>
    </footer>
  );
};
