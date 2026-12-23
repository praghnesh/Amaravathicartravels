import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../config/brand';

export const Footer: React.FC = () => {
  const fleetLinks = [
    { label: 'SWIFT DZIRE & ETIOS (4+1 SEATER)', to: '/car-rental?car=swift-dzire', highlight: false },
    { label: 'MARUTI ERTIGA & INNOVA (6+1 / 7+1)', to: '/car-rental?car=maruti-ertiga', highlight: false },
    { label: 'TOYOTA INNOVA CRYSTA (7+1 LUXURY)', to: '/car-rental?car=innova-crysta', highlight: false },
    { label: '12 SEATER FORCE URBANIA', to: '/bus-and-mini-bus?coach=force-urbania-12', highlight: false },
    { label: '16 SEATER FORCE URBANIA', to: '/bus-and-mini-bus?coach=force-urbania', highlight: false },
    { label: '12 SEATER TEMPO TRAVELLER', to: '/bus-and-mini-bus?coach=tempo-12', highlight: false },
    { label: '17 SEATER TEMPO TRAVELLER', to: '/bus-and-mini-bus?coach=tempo-traveller', highlight: false },
    { label: '26 SEATER MINI BUS', to: '/bus-and-mini-bus?coach=mini-bus', highlight: true },
    { label: '40 SEATER LUXURY & SLEEPER BUS', to: '/bus-and-mini-bus?coach=luxury-bus-40', highlight: false },
  ];

  const popularServices = [
    { label: 'HYDERABAD', to: '/routes/vijayawada-to-hyderabad' },
    { label: 'HYDERABAD TO VIJAYAWADA', to: '/routes/hyderabad-to-vijayawada' },
    { label: 'GUNTUR', to: '/routes/guntur-to-hyderabad' },
    { label: 'HYDERABAD TO GUNTUR', to: '/routes/hyderabad-to-guntur' },
    { label: 'TIRUPATI', to: '/routes/vijayawada-to-tirupati' },
    { label: 'VIZAG', to: '/routes/vijayawada-to-vizag' },
    { label: 'SRISAILAM', to: '/routes/vijayawada-to-srisailam' },
    { label: 'CHENNAI', to: '/routes/vijayawada-to-chennai' },
    { label: 'RAJAHMUNDRY', to: '/outstation-cabs' },
    { label: 'BHIMAVARAM', to: '/outstation-cabs' },
    { label: 'TENALI & ELURU', to: '/outstation-cabs' },
    { label: 'GANNAVARAM & SHAMSHABAD AIRPORT', to: '/airport-cabs' },
    { label: 'VIJAYAWADA SIGHTSEEING (4–12 HRS)', to: '/local-rentals' },
  ];

  return (
    <footer className="bg-[#0B0B0B] text-white pt-10 pb-20 sm:pb-16 border-t border-neutral-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1: Fleet & Coaches */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <h3 className="font-condensed text-xl font-extrabold uppercase tracking-wide text-white shrink-0">
                Our Fleet
              </h3>
              <div className="h-px bg-neutral-700 flex-1" />
            </div>
            <ul className="space-y-2.5 text-sm font-semibold tracking-wide">
              {fleetLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className={`hover:underline transition-colors ${
                      item.highlight ? 'text-[#D62828]' : 'text-white/95 hover:text-blue-300'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Popular Services From Vijayawada (HYD, Guntur, Tirupati, Vizag, Srisailam, Chennai...) */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <h3 className="font-condensed text-xl font-extrabold uppercase tracking-wide text-white">
                Popular Services From Vijayawada
              </h3>
              <div className="h-px bg-neutral-700 flex-1" />
            </div>
            <ul className="space-y-2.5 text-sm font-semibold tracking-wide">
              {popularServices.map((srv) => (
                <li key={srv.label}>
                  <Link
                    to={srv.to}
                    className="text-white/95 hover:text-blue-300 hover:underline transition-colors"
                  >
                    {srv.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us + White/Crimson Framed Logo Card — Screenshot 18 */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <h3 className="font-condensed text-xl font-extrabold uppercase tracking-wide text-white shrink-0">
                Contact Us
              </h3>
              <div className="h-px bg-neutral-700 flex-1" />
            </div>

            <Link
              to="/"
              className="bg-white border-4 border-[#C61D1D] px-3 py-2 inline-flex items-center gap-3 shadow-md"
            >
              <img
                src={BRAND.logo}
                alt={BRAND.name}
                className="w-11 h-11 object-contain"
              />
              <div className="text-left leading-tight">
                <div className="font-display text-base font-extrabold text-[#001B8E] tracking-tight">
                  Amaravathi
                </div>
                <div className="text-[10px] font-extrabold tracking-[0.15em] text-[#C61D1D] uppercase">
                  CAR &amp; BUS SERVICE
                </div>
              </div>
            </Link>

            <div className="space-y-1.5 text-xs sm:text-sm text-neutral-300">
              <p className="font-semibold text-white">{BRAND.headOffice.address}</p>
              <p>
                Phone / WhatsApp:{' '}
                <a href={`tel:${BRAND.phoneRaw}`} className="text-white font-bold hover:underline">
                  {BRAND.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={`mailto:${BRAND.email}`} className="hover:underline break-all">
                  {BRAND.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Utility Links & Copyright — Screenshot 18 */}
        <div className="pt-6 border-t border-neutral-800 space-y-4">
          <div className="flex flex-wrap gap-5 text-xs font-bold uppercase tracking-wider text-neutral-200">
            <Link to="/" className="hover:text-blue-300">Home</Link>
            <Link to="/home" className="hover:text-blue-300">Home 1</Link>
            <Link to="/contact" className="hover:text-blue-300">Contact</Link>
            <Link to="/about" className="hover:text-blue-300">About</Link>
            <Link to="/faqs" className="hover:text-blue-300">FAQs</Link>
            <Link to="/tariff" className="hover:text-blue-300">Tariff</Link>
            <Link to="/fleet" className="hover:text-blue-300">Fleet</Link>
            <Link to="/gallery" className="hover:text-blue-300">Gallery</Link>
            <Link to="/privacy-policy" className="hover:text-blue-300">Privacy Policy</Link>
          </div>
          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved. (Vijayawada • Guntur • Amaravati • Hyderabad)
          </p>
        </div>
      </div>
    </footer>
  );
};
