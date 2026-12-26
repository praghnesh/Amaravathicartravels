import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Clock,
  Phone,
  Route as RouteIcon,
} from 'lucide-react';
import { POPULAR_ROUTE_SPECS } from '../data/popularRoutesData';
import { FLEET } from '../data/fleet';
import { BRAND, formatINR } from '../config/brand';
import {
  HomeTwoFooter,
  HomeTwoHeader,
  HomeTwoMobileBar,
} from '../components/HomeTwoChrome';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const RouteDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { openBooking } = useBookingModal();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const route =
    POPULAR_ROUTE_SPECS.find((r) => r.slug === slug) || POPULAR_ROUTE_SPECS[0];

  usePageSeo({
    title: `${route.shortFrom} to ${route.shortTo} Cabs — Book One-Way & Round-Trip | ${BRAND.name}`,
    description: `Book one-way and round-trip cabs from ${route.shortFrom} to ${route.shortTo} (~${route.distanceKm} km, ${route.shortDuration}) with doorstep pickup and transparent fares. Call ${BRAND.phoneDisplay}.`,
    keywords: `${route.title}, ${route.shortFrom} to ${route.shortTo} cabs, ${route.shortFrom} to ${route.shortTo} cab, ${route.shortFrom} to ${route.shortTo} taxi, ${route.highway}, ${BRAND.name}`,
  });

  const openRouteBooking = () => {
    openBooking({
      mode: route.defaultTripType === 'local' ? 'local' : 'outstation',
      tripType: route.defaultTripType === 'roundtrip' ? 'roundtrip' : 'oneway',
      pickup: route.shortFrom,
      destination: route.shortTo,
      notes: `${route.shortFrom} to ${route.shortTo} (${route.distanceKm} km)`,
    });
  };

  const pickupText =
    route.pickupAreas || `${route.shortFrom} city limits and nearby hubs`;

  const routeFaqs = [
    {
      q: `How long does ${route.shortFrom} to ${route.shortTo} take by car?`,
      a: `The journey is about ${route.distanceKm} km on ${route.highway} and usually takes ${route.shortDuration}, depending on traffic and road conditions.`,
    },
    {
      q: `Are one-way and round-trip cabs available from ${route.shortFrom} to ${route.shortTo}?`,
      a: `Yes. Choose one way if you only need a drop in ${route.shortTo}, or book a round trip so the car waits while you finish work, temple visits, or family functions and brings you back to ${route.shortFrom}.`,
    },
    {
      q: 'Which car is best for this journey?',
      a: 'A sedan (Swift Dzire or Toyota Etios) works well for up to 4 people, while Maruti Ertiga, Toyota Innova, or Innova Crysta is better for families with extra luggage.',
    },
    {
      q: 'How are fares confirmed?',
      a: `Send your pickup point, journey date, and time on WhatsApp (${BRAND.phoneDisplay}). We confirm the vehicle and final fare before the trip.`,
    },
  ];

  const otherRoutes = POPULAR_ROUTE_SPECS.filter(
    (r) =>
      r.slug !== route.slug &&
      r.slug !== 'hourly-local-packages' &&
      r.slug !== 'airport-transfer-cabs'
  );

  const passengerCars = FLEET;

  return (
    <div className="home-two-theme min-h-screen bg-white text-[#08172E] pb-16 lg:pb-0">
      <HomeTwoHeader variant="light" onBookClick={openRouteBooking} />

      {/* 1. DARK NAVY ROUTE HERO */}
      <section className="relative bg-gradient-to-b from-[#081529] via-[#0B1C38] to-[#081529] text-white py-9 sm:py-14 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#F36F21]/10 blur-3xl"
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="text-[14px] text-slate-300 flex flex-wrap items-center gap-1.5 font-medium"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <Link to="/outstation-cabs" className="hover:text-white transition-colors">
              Routes
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-white font-semibold">
              {route.shortFrom} to {route.shortTo}
            </span>
          </nav>

          <div className="space-y-3 max-w-2xl">
            <h1 className="text-[36px] sm:text-[48px] font-extrabold text-white leading-[1.08] tracking-[-0.025em]">
              {route.shortFrom} to {route.shortTo} Cabs
            </h1>
            <p className="text-[17px] sm:text-[19px] text-slate-300 leading-[1.6]">
              Book one-way and round-trip cabs from {route.shortFrom} to {route.shortTo} with
              doorstep pickup and comfortable travel.
            </p>
          </div>

          {/* 3 Dark Metric Cards */}
          <div className="grid grid-cols-3 gap-3 max-w-2xl">
            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5 sm:p-5">
              <div className="text-[13px] text-slate-400 font-medium">Distance</div>
              <div className="text-[19px] sm:text-[23px] font-extrabold text-white mt-1.5 leading-tight">
                ~{route.distanceKm} km
              </div>
            </div>
            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5 sm:p-5">
              <div className="text-[13px] text-slate-400 font-medium">Travel time</div>
              <div className="text-[19px] sm:text-[23px] font-extrabold text-white mt-1.5 leading-tight">
                {route.shortDuration}
              </div>
            </div>
            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5 sm:p-5">
              <div className="text-[13px] text-slate-400 font-medium">Fares from</div>
              <div className="text-[19px] sm:text-[23px] font-extrabold text-[#F36F21] mt-1.5 leading-tight">
                {formatINR(route.startingFare)}
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={openRouteBooking}
              className="px-6 py-3.5 rounded-xl bg-[#F36F21] hover:bg-[#e16015] text-white font-bold text-[16px] inline-flex items-center gap-2 shadow-lg shadow-orange-600/20 cursor-pointer transition-colors"
            >
              <span>Book this route</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-6 py-3.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/15 text-white font-bold text-[16px] inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. MAIN EDITORIAL CONTENT + VEHICLES & FARES + ROUTE FAQs */}
      <section className="py-8 sm:py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Route Banner Card */}
          <div
            className={`rounded-[20px] border border-slate-200 overflow-hidden shadow-xs aspect-[3/2] max-w-2xl ${
              route.objectFit === 'contain' ? 'bg-white' : 'bg-slate-900'
            }`}
          >
            <img
              src={route.image}
              alt={`${route.shortFrom} to ${route.shortTo} cab`}
              className={`w-full h-full ${
                route.objectFit === 'contain' ? 'object-contain' : 'object-cover'
              }`}
            />
          </div>

          {/* About the Trip */}
          <div className="space-y-4">
            <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-[1.15]">
              About the {route.shortFrom} to {route.shortTo} trip
            </h2>
            <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.7]">
              Book a private cab from {route.shortFrom} to {route.shortTo} with doorstep pickup
              anywhere in {pickupText} and more – and drop at your address in {route.shortTo}.
            </p>
            <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.7]">
              The journey is about {route.distanceKm} km via {route.highway} and usually takes
              around {route.shortDuration}, depending on traffic and road conditions. It is a
              smooth highway drive, so a sedan works well for up to 4 people, while Ertiga or
              Innova Crysta is better for families with luggage.
            </p>
          </div>

          {/* One way or round trip */}
          <div className="space-y-2.5">
            <h3 className="text-[21px] sm:text-[23px] font-extrabold tracking-[-0.015em] text-[#08172E]">
              One way or round trip
            </h3>
            <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.7]">
              Choose one way if you only need a drop in {route.shortTo}. For a round trip, the car
              can wait while you finish work, visit local places or attend a function, and bring you
              back to {route.shortFrom}.
            </p>
          </div>

          {/* Booking */}
          <div className="space-y-3">
            <h3 className="text-[21px] sm:text-[23px] font-extrabold tracking-[-0.015em] text-[#08172E]">
              Booking
            </h3>
            <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.7]">
              Send your pickup point, date and time on WhatsApp. We confirm the car and the final
              fare before the trip.
            </p>
            <p className="text-[16px] sm:text-[17px] font-semibold text-[#08172E]">
              Call or WhatsApp:{' '}
              <a href={`tel:${BRAND.phoneRaw}`} className="text-[#D95B16] hover:underline">
                {BRAND.phoneDigitsZero.slice(1)}
              </a>
              .
            </p>
          </div>

          {/* Vehicles & fares */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-[1.18]">
              Vehicles &amp; fares: {route.shortFrom} to {route.shortTo}
            </h2>
            <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.7]">
              {route.fixedRates
                ? `Fixed corridor rates start at ${formatINR(route.startingFare)} (Sedan ₹${route.fixedRates.sedan.toLocaleString('en-IN')}, SUV ₹${route.fixedRates.suv.toLocaleString('en-IN')}, Innova ₹${route.fixedRates.innova.toLocaleString('en-IN')}, Crysta ₹${route.fixedRates.crysta.toLocaleString('en-IN')}). Send an enquiry and we'll confirm the best price.`
                : "Fares for this route are shared on request. Send an enquiry and we'll reply with the best price."}
            </p>
            <p className="text-[14px] sm:text-[15px] text-slate-500 leading-[1.6]">
              Fares are indicative and exclude tolls, parking, interstate permit and driver night
              charges unless stated. Final fare is confirmed before the trip.
            </p>

            {/* Quick Vehicle Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              {passengerCars.map((car) => (
                <div
                  key={car.id}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="text-[12px] font-extrabold uppercase tracking-wider text-[#D95B16]">
                      {car.seating} • AC
                    </div>
                    <div className="text-[17px] font-extrabold text-[#08172E] mt-0.5">{car.name}</div>
                    <div className="text-[13px] text-slate-500 mt-1">
                      ₹{car.outstationRatePerKm}/km • Min {car.minKmPerDay} km/day
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        mode: 'outstation',
                        tripType: route.defaultTripType === 'roundtrip' ? 'roundtrip' : 'oneway',
                        pickup: route.shortFrom,
                        destination: route.shortTo,
                        vehicleId: car.id,
                        notes: `${route.shortFrom} to ${route.shortTo} — ${car.name}`,
                      })
                    }
                    className="w-full py-2.5 px-3 rounded-xl bg-[#22B14C] hover:bg-[#1a9c40] text-white font-bold text-[13px] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Book {car.shortName}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Route FAQs */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-[1.18]">
              {route.shortFrom} to {route.shortTo} Cabs — FAQs
            </h2>

            <div className="bg-white rounded-[20px] border border-slate-200 divide-y divide-slate-200 overflow-hidden shadow-2xs">
              {routeFaqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full px-5 sm:px-6 py-4.5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 cursor-pointer transition-colors"
                    >
                      <span className="font-bold text-[16px] sm:text-[17px] text-[#08172E]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-[#F36F21]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 text-[15px] sm:text-[16px] text-slate-600 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Other popular routes */}
          <div className="space-y-5 pt-4 border-t border-slate-100">
            <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-[1.18]">
              Other popular routes
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {otherRoutes.map((other) => (
                <div
                  key={other.slug}
                  className="group rounded-[20px] border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
                >
                  <Link
                    to={`/routes/${other.slug}`}
                    className={`relative aspect-[3/2] overflow-hidden block ${
                      other.objectFit === 'contain' ? 'bg-white' : 'bg-slate-900'
                    }`}
                  >
                    <img
                      src={other.image}
                      alt={`${other.shortFrom} to ${other.shortTo} cab`}
                      className={`w-full h-full group-hover:scale-[1.03] transition-transform duration-300 ${
                        other.objectFit === 'contain' ? 'object-contain' : 'object-cover'
                      }`}
                    />
                    {!other.isBannerPoster && (
                      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/15 to-transparent p-3.5 text-white">
                        <div className="flex items-center gap-1.5 font-extrabold text-[16px] tracking-tight drop-shadow">
                          <span>{other.shortFrom}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#FBBF24]" />
                          <span className="text-[#FDE047]">{other.shortTo} Cabs</span>
                        </div>
                      </div>
                    )}
                  </Link>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h3 className="text-[18px] font-extrabold text-[#08172E] flex flex-wrap items-center gap-1.5">
                        <span>{other.shortFrom}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#F36F21]" />
                        <span>{other.shortTo} Cabs</span>
                      </h3>
                      <div className="flex items-center gap-3 text-[13px] text-slate-500 font-medium mt-1.5">
                        <span className="inline-flex items-center gap-1">
                          <RouteIcon className="w-3.5 h-3.5 text-slate-400" />
                          <span>~{other.distanceKm} km</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{other.shortDuration}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-end justify-between pt-2 border-t border-slate-100">
                      <div>
                        <div className="text-[12px] text-slate-500 font-medium">Starting from</div>
                        <div className="text-[24px] font-extrabold text-[#08172E] leading-tight">
                          {formatINR(other.startingFare)}
                        </div>
                      </div>
                      <Link
                        to={`/routes/${other.slug}`}
                        aria-label={`View ${other.shortFrom} to ${other.shortTo} route`}
                        className="w-10 h-10 rounded-full bg-slate-100 hover:bg-[#F36F21] text-[#08172E] hover:text-white flex items-center justify-center transition-colors"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HomeTwoFooter />

      <HomeTwoMobileBar
        whatsappMessage={`Hello ${BRAND.name}, I would like to book a cab from ${route.shortFrom} to ${route.shortTo}.`}
      />
    </div>
  );
};
