import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Phone, Briefcase, Users, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SocialShareBar } from '../components/SocialShareBar';
import { LatestPagesStrip } from '../components/LatestPagesStrip';
import { POPULAR_ROUTE_SPECS } from '../data/popularRoutesData';
import { FLEET } from '../data/fleet';
import { BRAND, buildWhatsAppUrl, formatINR } from '../config/brand';
import { RouteFareCalculator } from '../components/RouteFareCalculator';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const RouteDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { openBooking } = useBookingModal();

  const route =
    POPULAR_ROUTE_SPECS.find((r) => r.slug === slug) || POPULAR_ROUTE_SPECS[0];

  usePageSeo({
    title: `${route.title} — Fare Calculator & Rates | ${BRAND.name}`,
    description: `${route.cardSummary} ${route.description} Call ${BRAND.phoneDisplay}.`,
    keywords: `${route.title}, ${route.from} to ${route.to} cab, ${route.from} to ${route.to} taxi, ${route.highway}, Vijayawada car travels, Best car travels in Vijayawada, Innova crysta taxi service`,
  });

  const quickLinks = [
    { label: 'View full car & bus fleet', to: '/fleet' },
    { label: 'Check transparent tariff table', to: '/tariff' },
    { label: 'Mini Bus, Tempo & Force Urbania', to: '/bus-and-mini-bus' },
    { label: 'Frequently Asked Questions', to: '/faqs' },
    { label: 'Airport Taxi (VGA / RGIA)', to: '/airport-cabs' },
    { label: 'Local Car Rental (4h – 12h)', to: '/local-rentals' },
  ];

  const bookingChecklist = [
    'Estimated pickup time, exact pickup landmark in Vijayawada / Hyderabad / Guntur & passenger count',
    'Upfront clarity on per-km outstation tariff, fixed highway rates, driver batta & toll exclusions',
    'Verified driver contact details, live GPS tracking & clean AC vehicle photo shared before departure',
  ];

  return (
    <div className="bg-white text-neutral-900">
      {/* 1. Editorial Condensed H1 + Destination / Route Photo + 4-Tile Social Bar — Matches Screenshots 2-5 */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-6 space-y-5">
        <div className="space-y-2">
          <div className="text-xs text-slate-500 flex flex-wrap gap-1.5 font-medium">
            <Link to="/" className="hover:text-[#001B8E]">Home</Link>
            <span>/</span>
            <Link to="/outstation-cabs" className="hover:text-[#001B8E]">Popular Routes</Link>
            <span>/</span>
            <span className="text-[#001B8E] font-semibold">{route.title}</span>
          </div>
          <h1 className="font-condensed text-3xl sm:text-5xl font-extrabold text-neutral-950 uppercase tracking-tight">
            {route.title}
          </h1>
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#001B8E]">
            <span className="w-5 h-0.5 bg-[#001B8E]" />
            <span>{route.eyebrow} • {route.distanceKm} km ({route.duration})</span>
          </div>
        </div>

        <div className="border border-slate-200 overflow-hidden bg-slate-50 max-w-3xl">
          <img
            src={route.image}
            alt={`${route.title} — ${BRAND.name}`}
            className="w-full h-auto max-h-[420px] object-contain mx-auto"
          />
        </div>

        <SocialShareBar
          align="left"
          whatsappMessage={`Hello ${BRAND.name}, please share fare details for ${route.title}.`}
        />
      </section>

      {/* 2. Route Intro + Plan Your Booking + Quick Links */}
      <section className="pb-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-neutral-950">
                Reliable Travel Support from {route.from} to {route.to}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{route.description}</p>
              <p className="text-xs sm:text-sm font-bold text-[#001B8E] bg-blue-50 border border-blue-200 px-4 py-3">
                {route.cardSummary}
              </p>
              {route.promoNote && (
                <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-2">
                  {route.promoNote}
                </p>
              )}
            </div>

            <div className="space-y-2.5 pt-1">
              <h3 className="font-display text-lg sm:text-xl font-bold text-neutral-950">
                Plan Your Booking With Clarity
              </h3>
              <ul className="space-y-2">
                {bookingChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#22A84A] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  openBooking({
                    pickup: route.from,
                    destination: route.to,
                    notes: route.title,
                  })
                }
                className="px-6 py-2.5 bg-[#001B8E] hover:bg-[#001366] text-white font-bold text-xs sm:text-sm cursor-pointer shadow-sm"
              >
                Book Now
              </button>
              <a
                href={buildWhatsAppUrl(`Hello ${BRAND.name}, please share final quote for ${route.title}.`)}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-2.5 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="px-6 py-2.5 border border-[#001B8E] text-[#001B8E] hover:bg-blue-50 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 p-6 space-y-3">
            <h3 className="font-display text-base font-extrabold text-neutral-950">Quick Links</h3>
            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-slate-600">
              {quickLinks.map((q) => (
                <li key={q.label}>
                  <Link to={q.to} className="hover:text-[#001B8E] transition-colors">
                    {q.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-slate-200 text-xs text-slate-500">
              Route Corridor: <strong className="text-neutral-900">{route.highway}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Live Fare Calculator pre-set to this Route */}
      <section className="py-12 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-950">
              Calculate Exact Rate for {route.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Switch cars, hours, round-trip days, or custom distance to check exact estimated charges before booking.
            </p>
          </div>
          <RouteFareCalculator initialRouteSlug={route.slug} />
        </div>
      </section>

      {/* 4. Fleet Options for this Route */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#001B8E]">
              <span className="w-5 h-0.5 bg-[#001B8E]" />
              <span>Fleet</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-950">
              Vehicle options for {route.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FLEET.map((car) => (
              <div
                key={car.id}
                className="bg-white border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="relative h-48 bg-slate-950 flex items-center justify-center p-2">
                    <img src={car.image} alt={car.name} className="w-full h-full object-contain" />
                    <span className="absolute top-3 right-3 px-3 py-0.5 bg-[#001B8E] text-white text-xs font-extrabold">
                      ₹{car.outstationRatePerKm}/km
                    </span>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base font-extrabold text-neutral-950">{car.name}</h3>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600">
                        <Users className="w-3.5 h-3.5 text-[#001B8E]" /> {car.seating}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600">
                      Min {car.minKmPerDay} km/day • Batta {formatINR(car.driverBatta)}/day
                    </div>
                  </div>
                </div>
                <div className="px-4 pb-4 flex gap-2">
                  <a
                    href={`tel:${BRAND.phoneRaw}`}
                    className="flex-1 py-2 bg-[#001B8E] text-white font-bold text-xs inline-flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 fill-white" />
                    <span>{BRAND.phoneDigitsZero}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        pickup: route.from,
                        destination: route.to,
                        vehicleId: car.id,
                        notes: route.title,
                      })
                    }
                    className="flex-1 py-2 bg-[#22A84A] text-white font-bold text-xs cursor-pointer inline-flex items-center justify-center gap-1"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Book</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LatestPagesStrip />
    </div>
  );
};
