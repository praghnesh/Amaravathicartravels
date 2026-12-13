import React from 'react';
import { Link } from 'react-router-dom';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BRAND, buildWhatsAppUrl } from '../config/brand';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B192C] text-slate-300 border-t border-white/10 pt-14 pb-24 sm:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10 text-xs sm:text-[13px]">
          {/* Column 1: Brand Summary (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="bg-white rounded-xl p-1 shadow-xs">
                <img
                  src={BRAND.logo}
                  alt={BRAND.name}
                  className="w-12 h-12 rounded-lg object-contain"
                />
              </div>
              <div>
                <div className="font-display font-extrabold text-sm sm:text-base text-white uppercase tracking-tight">
                  {BRAND.name}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F06418]">
                  {BRAND.tagline}
                </div>
              </div>
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-xs">
              {BRAND.heroSubtitle}
            </p>
            <a
              href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a cab.`)}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Support"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#25D366] text-white inline-flex items-center justify-center transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Column 2: Services (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-extrabold text-white text-xs uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-slate-400">
              {[
                { to: '/local-rentals', label: 'Car Travels in Vijayawada' },
                { to: '/local-rentals', label: 'Local Car Rental' },
                { to: '/outstation-cabs', label: 'Outstation Cabs' },
                { to: '/airport-cabs', label: 'Airport Taxi' },
                { to: '/corporate-travel', label: 'Corporate Travel' },
                { to: '/bus-and-mini-bus', label: 'Bus & Mini Bus' },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="hover:text-[#F06418] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Popular Routes (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-extrabold text-white text-xs uppercase tracking-wider mb-4">
              Popular Routes
            </h3>
            <ul className="space-y-2.5 text-slate-400">
              {[
                { to: '/outstation-cabs', label: 'Hyderabad to Vijayawada cabs' },
                { to: '/outstation-cabs', label: 'Vijayawada to Hyderabad cabs' },
                { to: '/outstation-cabs', label: 'Hyderabad to Guntur cabs' },
                { to: '/outstation-cabs', label: 'Guntur to Hyderabad cabs' },
                { to: '/outstation-cabs', label: 'Vijayawada to Tirupati cabs' },
                { to: '/outstation-cabs', label: 'Vijayawada to Vizag cabs' },
                { to: '/local-rentals', label: 'Hourly (4–12 hrs) cabs' },
                { to: '/airport-cabs', label: 'Airport Transfer cabs' },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="hover:text-[#F06418] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-extrabold text-white text-xs uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-slate-400">
              {[
                { to: '/', label: 'Home' },
                { to: '/fleet', label: 'Fleet' },
                { to: '/tariff', label: 'Tariff' },
                { to: '/bus-and-mini-bus', label: 'Bus & Mini Bus' },
                { to: '/about', label: 'About' },
                { to: '/contact', label: 'Contact' },
                { to: '/privacy-policy', label: 'Privacy Policy' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-[#F06418] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Reach Us (2 cols) */}
          <div className="lg:col-span-2 space-y-2.5 text-slate-400">
            <h3 className="font-display font-extrabold text-white text-xs uppercase tracking-wider mb-4">
              Reach Us
            </h3>
            <p className="leading-relaxed">{BRAND.headOffice.address}</p>
            <p>
              <a href={`tel:${BRAND.phoneRaw}`} className="text-white font-bold hover:text-[#F06418]">
                {BRAND.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a cab.`)}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#25D366]"
              >
                WhatsApp {BRAND.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${BRAND.email}`} className="hover:text-[#F06418] break-all">
                {BRAND.email}
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>Vijayawada • Guntur • Amaravati • Hyderabad</p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
