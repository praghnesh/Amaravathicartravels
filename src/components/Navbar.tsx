import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Search, Phone, ChevronRight, ChevronDown } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { POPULAR_ROUTE_SPECS } from '../data/popularRoutesData';
import { WhatsAppIcon } from './WhatsAppIcon';

const SEARCH_INDEX = [
  ...POPULAR_ROUTE_SPECS.map((r) => ({ label: r.title, to: `/routes/${r.slug}` })),
  { label: 'Home Two — Main Landing Page', to: '/' },
  { label: 'Vijayawada Car Travels', to: '/vijayawada-car-travels' },
  { label: 'Vijayawada Car Services & Vijayawada Car Taxi', to: '/vijayawada-car-services' },
  { label: 'Home Classic (Original)', to: '/home' },
  { label: 'Our Full Fleet (Cars, Tempo, Urbania & Buses)', to: '/fleet' },
  { label: 'Tariff & Fixed Hyderabad Corridor Rates', to: '/tariff' },
  { label: 'Bus, Mini Bus & Force Urbania Gallery', to: '/gallery' },
  { label: 'Local Car Rentals (4 / 6 / 8 / 10 / 12 Hrs)', to: '/local-rentals' },
  { label: 'Outstation Cabs & Fare Calculator', to: '/outstation-cabs' },
  { label: 'Gannavaram (VGA) & Shamshabad Airport Taxis', to: '/airport-cabs' },
  { label: 'Corporate Cab Booking', to: '/corporate-travel' },
  { label: 'About Amaravathi Car Travels', to: '/about' },
  { label: 'Frequently Asked Questions (FAQs)', to: '/faqs' },
  { label: 'Contact Benz Circle Dispatch', to: '/contact' },
];

const VEHICLE_SUBMENU = [
  { label: 'All Cars & Coaches Overview', to: '/fleet' },
  { label: 'Swift Dzire AC Sedan (4+1)', to: '/car-rental?car=swift-dzire' },
  { label: 'Toyota Etios AC Sedan (4+1)', to: '/car-rental?car=toyota-etios' },
  { label: 'Maruti Ertiga SUV (6+1)', to: '/car-rental?car=maruti-ertiga' },
  { label: 'Toyota Innova (7+1)', to: '/car-rental?car=toyota-innova' },
  { label: 'Toyota Innova Crysta (7+1 Luxury)', to: '/car-rental?car=innova-crysta' },
  { label: '12 Seater Force Urbania', to: '/bus-and-mini-bus?coach=force-urbania-12' },
  { label: '16 Seater Force Urbania', to: '/bus-and-mini-bus?coach=force-urbania' },
  { label: '12 Seater AC Tempo Traveller', to: '/bus-and-mini-bus?coach=tempo-12' },
  { label: '17 Seater AC Tempo Traveller', to: '/bus-and-mini-bus?coach=tempo-traveller' },
  { label: '19 / 24 / 26 Seater AC Mini Bus', to: '/bus-and-mini-bus?coach=mini-bus' },
  { label: '40-Seater Luxury Tourist Bus', to: '/bus-and-mini-bus?coach=luxury-bus-40' },
  { label: 'Local Hourly Rentals (4h – 12h)', to: '/local-rentals' },
  { label: 'Airport Pickup & Drop (VGA / RGIA)', to: '/airport-cabs' },
  { label: 'Corporate & Wedding Fleet', to: '/corporate-travel' },
];

const TOUR_SUBMENU = [
  { label: 'Hyderabad to Vijayawada Cabs', to: '/routes/hyderabad-to-vijayawada' },
  { label: 'Vijayawada to Hyderabad Cabs', to: '/routes/vijayawada-to-hyderabad' },
  { label: 'Hyderabad to Guntur Cabs', to: '/routes/hyderabad-to-guntur' },
  { label: 'Guntur to Hyderabad Cabs', to: '/routes/guntur-to-hyderabad' },
  { label: 'Tirupati & Tirumala Pilgrimage', to: '/routes/vijayawada-to-tirupati' },
  { label: 'Visakhapatnam (Vizag) & Araku Tour', to: '/routes/vijayawada-to-vizag' },
  { label: 'Srisailam Mallikarjuna Darshan', to: '/routes/vijayawada-to-srisailam' },
  { label: 'Chennai Outstation & Airport Cabs', to: '/routes/vijayawada-to-chennai' },
  { label: 'Vijayawada Sightseeing (4h – 12h)', to: '/routes/hourly-local-packages' },
  { label: 'All Outstation Routes & Calculator', to: '/outstation-cabs' },
];

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<'vehicles' | 'tours' | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const filteredResults = query.trim()
    ? SEARCH_INDEX.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 6)
    : SEARCH_INDEX.slice(0, 6);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Vijayawada Car Travels', to: '/vijayawada-car-travels' },
    { label: 'Vijayawada Car Services & Taxi', to: '/vijayawada-car-services' },
    { label: 'Home 1', to: '/home' },
    { label: 'Local Rentals', to: '/local-rentals' },
    { label: 'Outstation Cabs', to: '/outstation-cabs' },
    { label: 'Airport Taxis', to: '/airport-cabs' },
    { label: 'Tariff', to: '/tariff' },
    { label: 'Fleet', to: '/fleet' },
    { label: 'Bus & Mini Bus', to: '/bus-and-mini-bus' },
    { label: 'FAQs', to: '/faqs' },
    { label: 'About Us', to: '/about' },
    { label: 'Contact Us', to: '/contact' },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
    setExpandedGroup(null);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#001B8E] text-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-2.5 sm:py-3 space-y-1.5">
          {/* Centered Crisp White Logo Card */}
          <div className="flex justify-center">
            <Link
              to="/"
              onClick={closeMenu}
              className="bg-white px-3.5 py-1.5 rounded-xs shadow-sm inline-flex items-center gap-2.5 hover:opacity-95 transition-opacity"
            >
              <img
                src={BRAND.logo}
                alt={BRAND.name}
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
              />
              <div className="leading-tight text-left">
                <div className="font-display text-sm sm:text-base font-extrabold text-[#001B8E] tracking-tight">
                  Amaravathi
                </div>
                <div className="text-[9px] sm:text-[10px] font-extrabold tracking-[0.16em] text-amber-600 uppercase border-t border-amber-500/40 pt-0.5">
                  CAR &amp; BUS TRAVELS
                </div>
              </div>
            </Link>
          </div>

          <div className="text-center text-xs sm:text-sm font-medium text-white/95">
            Contact Us:
          </div>

          {/* Always-Visible Hamburger Left | Phone Numbers Center | Search Right */}
          <div className="flex items-center justify-between gap-2 py-0.5">
            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => {
                setSearchOpen(false);
                setMenuOpen((prev) => !prev);
              }}
              className="p-2 -ml-2 text-white hover:bg-white/15 rounded-xs cursor-pointer inline-flex items-center gap-1.5"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              <span className="hidden sm:inline text-xs font-semibold text-white/90">Menu</span>
            </button>

            <div className="text-center font-semibold text-sm sm:text-base tracking-wide leading-snug flex-1">
              <a href={`tel:${BRAND.phoneRaw}`} className="hover:underline inline-block">
                93935 91444
              </a>
              <span className="mx-2 text-white/60">|</span>
              <a href={`tel:${BRAND.phoneRaw}`} className="hover:underline inline-block">
                093935 91444
              </a>
            </div>

            <button
              type="button"
              aria-label="Search routes and vehicles"
              onClick={() => {
                closeMenu();
                setSearchOpen((prev) => !prev);
              }}
              className="p-2 -mr-2 text-white hover:bg-white/15 rounded-xs cursor-pointer"
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>
          </div>

          {/* Crisp White "WhatsApp Us" CTA Button — Always Visible in Sticky Header */}
          <div className="flex justify-center pt-0.5 pb-1">
            <a
              href={buildWhatsAppUrl(
                `Hello ${BRAND.name}, I would like to book a cab / mini bus in Vijayawada.`
              )}
              target="_blank"
              rel="noreferrer"
              className="bg-white hover:bg-slate-100 text-neutral-900 font-semibold text-xs sm:text-sm px-6 py-2 rounded-xs shadow-sm inline-flex items-center gap-2 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-neutral-900" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Desktop Horizontal Quick Bar */}
          <nav className="hidden lg:flex items-center justify-center gap-1 pt-2 border-t border-white/15">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-2.5 py-1.5 rounded-xs text-xs font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-[#001B8E]'
                      : 'text-white/90 hover:bg-white/15 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Quick Route & Vehicle Search Bar */}
        {searchOpen && (
          <div className="bg-white text-neutral-900 border-t border-slate-200 px-4 py-4 shadow-xl">
            <div className="max-w-2xl mx-auto space-y-3">
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search route, car, Urbania, Mini Bus, Hyderabad, Guntur..."
                className="w-full border border-slate-300 focus:border-[#001B8E] focus:outline-none rounded-md px-3.5 py-2.5 text-sm font-medium"
              />
              <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
                {filteredResults.map((res) => (
                  <button
                    key={res.to}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery('');
                      navigate(res.to);
                    }}
                    className="w-full text-left py-2.5 px-2 text-xs sm:text-sm font-semibold text-[#001B8E] hover:bg-blue-50 cursor-pointer flex items-center justify-between"
                  >
                    <span>{res.label}</span>
                    <span className="text-slate-400">→</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Full-Screen Overlay Toggler Drawer — Matches Uploaded Navigation Screenshots */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
          className="fixed inset-0 z-50 bg-[#0A1348]/95 backdrop-blur-xs text-white overflow-y-auto flex flex-col"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/15">
            <Link to="/" onClick={closeMenu} className="font-condensed text-lg font-extrabold tracking-wide uppercase">
              {BRAND.name}
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="p-2 text-white hover:bg-white/15 rounded-xs cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <nav className="flex-1 max-w-lg w-full mx-auto px-6 py-8 flex flex-col items-center justify-center space-y-5 text-center">
            <Link
              to="/"
              onClick={closeMenu}
              className="text-xl sm:text-2xl font-medium hover:text-blue-200 transition-colors"
            >
              Home
            </Link>

            <Link
              to="/home"
              onClick={closeMenu}
              className="text-xl sm:text-2xl font-medium hover:text-blue-200 transition-colors"
            >
              Home 1 (Classic)
            </Link>

            <Link
              to="/vijayawada-car-travels"
              onClick={closeMenu}
              className="text-xl sm:text-2xl font-medium hover:text-blue-200 transition-colors"
            >
              Vijayawada Car Travels
            </Link>

            <Link
              to="/vijayawada-car-services"
              onClick={closeMenu}
              className="text-xl sm:text-2xl font-medium hover:text-blue-200 transition-colors"
            >
              Vijayawada Car Services &amp; Vijayawada Car Taxi
            </Link>

            <Link
              to="/about"
              onClick={closeMenu}
              className="text-xl sm:text-2xl font-medium hover:text-blue-200 transition-colors"
            >
              About Us
            </Link>

            {/* Expandable Our Vehicles Accordion */}
            <div className="w-full space-y-3">
              <button
                type="button"
                onClick={() =>
                  setExpandedGroup((prev) => (prev === 'vehicles' ? null : 'vehicles'))
                }
                aria-expanded={expandedGroup === 'vehicles'}
                className="w-full inline-flex items-center justify-center gap-2 text-xl sm:text-2xl font-medium hover:text-blue-200 transition-colors cursor-pointer"
              >
                <span>Our Vehicles</span>
                {expandedGroup === 'vehicles' ? (
                  <ChevronDown className="w-5 h-5" />
                ) : (
                  <ChevronRight className="w-5 h-5" />
                )}
              </button>
              {expandedGroup === 'vehicles' && (
                <div className="bg-white/10 border border-white/15 rounded-sm py-3 px-4 space-y-2.5 text-left">
                  {VEHICLE_SUBMENU.map((sub) => (
                    <Link
                      key={sub.label}
                      to={sub.to}
                      onClick={closeMenu}
                      className="block text-sm font-medium text-white/95 hover:text-white hover:underline py-0.5"
                    >
                      • {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Expandable Tour Packages Accordion */}
            <div className="w-full space-y-3">
              <button
                type="button"
                onClick={() =>
                  setExpandedGroup((prev) => (prev === 'tours' ? null : 'tours'))
                }
                aria-expanded={expandedGroup === 'tours'}
                className="w-full inline-flex items-center justify-center gap-2 text-xl sm:text-2xl font-medium hover:text-blue-200 transition-colors cursor-pointer"
              >
                <span>Tour Packages</span>
                {expandedGroup === 'tours' ? (
                  <ChevronDown className="w-5 h-5" />
                ) : (
                  <ChevronRight className="w-5 h-5" />
                )}
              </button>
              {expandedGroup === 'tours' && (
                <div className="bg-white/10 border border-white/15 rounded-sm py-3 px-4 space-y-2.5 text-left">
                  {TOUR_SUBMENU.map((sub) => (
                    <Link
                      key={sub.to}
                      to={sub.to}
                      onClick={closeMenu}
                      className="block text-sm font-medium text-white/95 hover:text-white hover:underline py-0.5"
                    >
                      • {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/faqs"
              onClick={closeMenu}
              className="text-xl sm:text-2xl font-medium hover:text-blue-200 transition-colors"
            >
              Frequently Asked Questions (FAQs)
            </Link>

            <Link
              to="/gallery"
              onClick={closeMenu}
              className="text-xl sm:text-2xl font-medium hover:text-blue-200 transition-colors"
            >
              Our Vehicles Image Gallery
            </Link>

            <Link
              to="/tariff"
              onClick={closeMenu}
              className="text-xl sm:text-2xl font-medium hover:text-blue-200 transition-colors"
            >
              Tariff &amp; Fixed Rates
            </Link>

            <Link
              to="/contact"
              onClick={closeMenu}
              className="text-xl sm:text-2xl font-medium hover:text-blue-200 transition-colors"
            >
              Contact Us
            </Link>
          </nav>

          <div className="max-w-lg w-full mx-auto px-6 pb-8 pt-4 border-t border-white/15 flex gap-3">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="flex-1 py-3 bg-white text-[#001B8E] font-extrabold text-xs sm:text-sm text-center rounded-xs inline-flex items-center justify-center gap-1.5"
            >
              <Phone className="w-4 h-4" />
              <span>{BRAND.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl(`Hello ${BRAND.name}, I need a quote for a car / bus in Vijayawada.`)}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-3 bg-[#22A84A] text-white font-extrabold text-xs sm:text-sm text-center rounded-xs inline-flex items-center justify-center gap-1.5"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
