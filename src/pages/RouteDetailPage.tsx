import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Phone, Briefcase, Users } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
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
  });

  const quickLinks = [
    { label: 'View fleet vehicles', to: '/fleet' },
    { label: 'Check transparent tariff', to: '/tariff' },
    { label: `Contact ${BRAND.name}`, to: '/contact' },
    { label: 'Outstation Cabs', to: '/outstation-cabs' },
    { label: 'Airport Taxi', to: '/airport-cabs' },
    { label: 'Local Car Rental', to: '/local-rentals' },
  ];

  const whatWeOffer = [
    {
      title: 'Local and airport rides',
      desc: 'Book a cab for Benz Circle, Kanuru, Patamata, Governorpet, Vijayawada Railway Station and Gannavaram Airport pickups or drops.',
    },
    {
      title: 'Outstation travel',
      desc: 'Plan comfortable outstation cabs from Vijayawada & Guntur to major cities with professional drivers and clear trip details.',
    },
    {
      title: 'Vehicle options',
      desc: 'Choose from our active fleet shown on the website, including Sedans, Ertiga SUV, Innova Crysta, Force Urbania, Tempo Traveller & Buses.',
    },
  ];

  return (
    <div>
      {/* 1. Top Dark Navy Banner */}
      <section className="bg-[#0F2137] text-white py-12 sm:py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F06418]">
            <span className="w-5 h-0.5 bg-[#F06418]" />
            <span>{route.eyebrow}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold">{route.title}</h1>
          <div className="text-xs text-slate-300 flex flex-wrap gap-2">
            <Link to="/" className="hover:text-[#F06418]">Home</Link>
            <span>/</span>
            <Link to="/outstation-cabs" className="hover:text-[#F06418]">Popular Routes</Link>
            <span>/</span>
            <span className="text-white font-semibold">{route.title}</span>
          </div>
        </div>
      </section>

      {/* 2. Route Intro + Quick Links Card */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F06418]">
              <span className="w-5 h-0.5 bg-[#F06418]" />
              <span>Service</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E223D]">
              Reliable travel support from {route.from} to {route.to}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{route.description}</p>
            <p className="text-xs sm:text-sm font-bold text-[#0E223D] bg-orange-50 border border-orange-200 rounded-xl px-4 py-3">
              {route.cardSummary}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  openBooking({
                    pickup: route.from,
                    destination: route.to,
                    notes: route.title,
                  })
                }
                className="px-6 py-2.5 rounded-full bg-[#F06418] hover:bg-[#DC530A] text-white font-bold text-xs sm:text-sm cursor-pointer shadow-sm"
              >
                Book Now
              </button>
              <a
                href={buildWhatsAppUrl(`Hello ${BRAND.name}, please share final quote for ${route.title}.`)}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EB956] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="px-6 py-2.5 rounded-full border border-[#0E223D] text-[#0E223D] hover:bg-slate-50 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3">
            <h3 className="font-display text-base font-extrabold text-[#0E223D]">Quick links</h3>
            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-slate-600">
              {quickLinks.map((q) => (
                <li key={q.label}>
                  <Link to={q.to} className="hover:text-[#F06418] transition-colors">
                    {q.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Live Fare Calculator pre-set to this Route */}
      <section className="py-12 bg-[#F1F5F9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E223D]">
              Calculate Exact Rate for {route.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Switch cars, hours, round-trip days, or custom distance to check exact estimated charges before booking.
            </p>
          </div>
          <RouteFareCalculator initialRouteSlug={route.slug} />
        </div>
      </section>

      {/* 4. What We Offer */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F06418]">
              <span className="w-5 h-0.5 bg-[#F06418]" />
              <span>What We Offer</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E223D]">
              Travel options for real customer needs
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Choose the service type that matches your pickup, route, luggage and passenger count.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whatWeOffer.map((item) => (
              <div
                key={item.title}
                className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-200/70 space-y-2"
              >
                <h3 className="font-display text-base font-extrabold text-[#0E223D]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Fleet Options for this Route */}
      <section className="py-12 sm:py-16 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F06418]">
              <span className="w-5 h-0.5 bg-[#F06418]" />
              <span>Fleet</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E223D]">
              Vehicle options for {route.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FLEET.map((car) => (
              <div
                key={car.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 bg-[#0F2137] flex items-center justify-center p-2">
                    <img src={car.image} alt={car.name} className="w-full h-full object-contain" />
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#F06418] text-white text-xs font-extrabold">
                      ₹{car.outstationRatePerKm}/km
                    </span>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base font-extrabold text-[#0E223D]">{car.name}</h3>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600">
                        <Users className="w-3.5 h-3.5 text-[#F06418]" /> {car.seating}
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
                    className="flex-1 py-2 rounded-full bg-[#008a00] text-white font-bold text-xs inline-flex items-center justify-center gap-1.5"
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
                    className="flex-1 py-2 rounded-full bg-[#F06418] text-white font-bold text-xs cursor-pointer inline-flex items-center justify-center gap-1"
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
    </div>
  );
};
