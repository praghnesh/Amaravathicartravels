import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  Phone,
  Users,
  CheckCircle2,
  Star,
  ChevronDown,
  Briefcase,
} from 'lucide-react';
import { BRAND, formatINR } from '../config/brand';
import { FLEET, VehicleCategory } from '../data/fleet';
import { TOUR_HIGHLIGHTS } from '../data/routes';
import { POPULAR_ROUTE_SPECS } from '../data/popularRoutesData';
import { BookingWidget } from '../components/BookingWidget';
import { RouteFareCalculator } from '../components/RouteFareCalculator';
import { PromoCarousel } from '../components/PromoCarousel';
import { ServiceCoverageSeoSection } from '../components/ServiceCoverageSeoSection';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const HomePage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const fareRef = useRef<HTMLDivElement | null>(null);
  const [fleetFilter, setFleetFilter] = useState<'all' | VehicleCategory>('all');
  const [openFaq, setOpenFaq] = useState(0);

  usePageSeo({
    title:
      'Amaravathi Car Travels | Drive with Trust — Best Cab Travels in Vijayawada, Guntur & Hyderabad',
    description:
      'Reliable local car rentals (4/6/8/10/12 hrs), outstation one-way/round-trip cabs, Gannavaram & Shamshabad airport taxis, Innova Crysta, Force Urbania, Tempo Traveller & 40-Seater Luxury Bus. Call +91 93935 91444.',
  });

  const visibleFleet =
    fleetFilter === 'all' ? FLEET : FLEET.filter((v) => v.category === fleetFilter);

  const testimonials = [
    {
      initial: 'R',
      avatarBg: 'bg-[#0E1E36]',
      name: 'Rajesh K.',
      route: 'Vijayawada to Hyderabad',
      quote:
        'Best cab service in Vijayawada. Driver was on time at Benz Circle, car was spotless and no hidden charges. Highly recommend!',
    },
    {
      initial: 'P',
      avatarBg: 'bg-[#F06418]',
      name: 'Priya S.',
      route: 'Vijayawada to Tirupati',
      quote:
        'We booked a family trip in an Innova Crysta. The chauffeur was courteous on Tirumala ghat and the ride was super comfortable.',
    },
    {
      initial: 'A',
      avatarBg: 'bg-[#22C55E]',
      name: 'Amit R.',
      route: 'Guntur to Hyderabad',
      quote:
        'Great experience on our Guntur to Hyderabad drop. GPS link gave our family peace of mind and fare matched the fixed quote.',
    },
    {
      initial: 'S',
      avatarBg: 'bg-[#0E1E36]',
      name: 'Suresh B.',
      route: 'Vijayawada (16-Seater Force Urbania)',
      quote:
        'Hired a 16-seater Force Urbania for our family wedding transfers. Clean pushback seats, powerful AC and punctual on 93935 91444.',
    },
  ];

  const faqs = [
    {
      q: 'How do I book a cab?',
      a: `Use the fare bar on this page to pick your Route, Date and Car Type, tap Book Now to send directly via WhatsApp, or call us 24/7 on ${BRAND.phoneDisplay}. We assign a verified chauffeur within minutes.`,
    },
    {
      q: 'Do you charge extra for AC or hidden batta?',
      a: 'No surprises — AC stays ON throughout every journey at no extra cost, and standard per-km, fixed corridor (₹5,000 / ₹6,000 / ₹8,000 / ₹8,500), and driver batta terms are shared clearly before dispatch.',
    },
    {
      q: 'Are your drivers verified?',
      a: 'Yes. Every chauffeur is police-verified, holds a commercial highway driving licence, and is briefed on safe driving across Vijayawada, Guntur, Tirumala ghat, and NH-65 to Hyderabad.',
    },
    {
      q: 'Can I track my ride?',
      a: 'Yes. Every sedan, SUV, Innova Crysta, Tempo Traveller, Force Urbania, and Luxury Bus is GPS-enabled, and live route tracking details are shared with passengers upon request.',
    },
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[430px] sm:min-h-[500px] flex items-center overflow-hidden bg-[#0F2137]">
        <img
          src={BRAND.heroBg}
          alt="Amaravathi Car Travels Innova Crysta on Vijayawada highway bridge"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2137]/70 via-[#0F2137]/20 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-12 sm:py-16">
          <div className="bg-[#2D3846]/92 backdrop-blur-md text-white rounded-2xl p-6 sm:p-8 max-w-[440px] shadow-2xl border border-white/10 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#102033] text-white text-xs font-semibold">
              <span className="w-4 h-4 rounded-full bg-[#F06418] flex items-center justify-center shrink-0">
                <Play className="w-2.5 h-2.5 fill-white ml-0.5" />
              </span>
              <span>Local, airport and outstation rides</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-display text-3xl sm:text-[40px] font-extrabold leading-[1.12] tracking-tight">
                Best Cab Travels in AP &amp; Telangana
              </h1>
              <p className="text-slate-200 text-sm leading-relaxed">
                Reliable local, airport and outstation cab services with professional drivers and transparent pricing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => fareRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                className="px-6 py-2.5 rounded-full bg-[#F06418] hover:bg-[#DC530A] text-white font-bold text-sm shadow-md cursor-pointer transition-colors"
              >
                Get a fare
              </button>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="px-6 py-2.5 rounded-full border border-white/40 hover:bg-white/10 text-white font-bold text-sm transition-colors"
              >
                Call us
              </a>
            </div>

            <div className="pt-1">
              <div className="font-display text-xl font-extrabold leading-none">24/7</div>
              <div className="text-xs text-slate-300 mt-1">Live support</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLOATING "Get a fare for your trip" WIDGET */}
      <section ref={fareRef} className="-mt-10 sm:-mt-12 relative z-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <BookingWidget />
        </div>
      </section>

      {/* 3. CAR TRAVELS IN VIJAYAWADA — Split Intro + 2x2 Cards */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] uppercase text-[#F06418]">
              <span className="w-6 h-0.5 bg-[#F06418]" />
              <span>Car Travels in Vijayawada</span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0E223D] leading-tight">
              Local, airport and outstation cab service
            </h2>

            <div className="space-y-3 text-slate-600 text-sm sm:text-[15px] leading-relaxed">
              <p>
                {BRAND.name} provides reliable Car Travels in Vijayawada for city rides, outstation trips, Vijayawada Airport transfers, corporate travel and family journeys. Whether you need a local car rental in Vijayawada for 4, 6, 8, 10 or 12 hours, a taxi service for railway station pickup, or outstation cabs to Hyderabad &amp; Guntur, our team keeps the process simple and transparent.
              </p>
              <p>
                Customers can choose from our active fleet including Sedans, Ertiga, Innova, Innova Crysta, Force Tempo Traveller, Force Urbania, SML Mini Bus &amp; 40-Seater Luxury Bus serving Benz Circle, Kanuru, Patamata, Governorpet, Gannavaram Airport and Amaravati.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/local-rentals"
                className="px-6 py-2.5 rounded-full bg-[#F06418] hover:bg-[#DC530A] text-white font-bold text-sm shadow-sm transition-colors"
              >
                Explore services
              </Link>
              <Link
                to="/fleet"
                className="px-6 py-2.5 rounded-full border border-[#0E223D] text-[#0E223D] hover:bg-slate-50 font-bold text-sm transition-colors"
              >
                View fleet
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: 'Local Car Rental',
                desc: '4, 6, 8, 10 & 12 hour city travel for business trips, shopping, events and pickups.',
                to: '/local-rentals',
              },
              {
                title: 'Outstation Cabs',
                desc: 'One-way and round-trip cab service from Vijayawada & Guntur to active routes.',
                to: '/outstation-cabs',
              },
              {
                title: 'Airport Taxi',
                desc: 'Pickup and drop support for Vijayawada International Airport at Gannavaram & RGIA.',
                to: '/airport-cabs',
              },
              {
                title: 'Corporate Travel',
                desc: 'Planned office, executive Innova Crysta and business travel support with GST billing.',
                to: '/corporate-travel',
              },
            ].map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="bg-white border border-slate-100 hover:border-orange-200 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all block"
              >
                <h3 className="font-display text-lg font-extrabold text-[#0E223D] mb-2">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{card.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section className="py-14 sm:py-16 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F06418]">
              <span className="w-5 h-0.5 bg-[#F06418]" />
              <span>Services</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0E223D]">
              Car Rental Services in Vijayawada
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Choose the right cab service for local city use, airport transfers or longer outstation journeys.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Local Car Rental in Vijayawada',
                desc: 'For city travel, 4h/6h/8h/10h/12h hourly packages, railway station pickup, meetings, shopping and family events.',
                to: '/local-rentals',
              },
              {
                title: 'Outstation Cabs from Vijayawada',
                desc: 'Book one-way or round-trip rides to Hyderabad, Guntur, Tirupati, Vizag & active routes with clear fare details.',
                to: '/outstation-cabs',
              },
              {
                title: 'Vijayawada Airport Taxi',
                desc: 'Airport pickup and drop service for Gannavaram Airport (VGA) & Shamshabad Airport (RGIA) with clean cars and timely planning.',
                to: '/airport-cabs',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-extrabold text-[#0E223D]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
                <Link
                  to={item.to}
                  className="text-xs sm:text-sm font-bold text-[#F06418] hover:text-[#DC530A]"
                >
                  Learn more
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR FLEET — Cars, Tempo, Urbania & Buses with Per-Km + Min Km/day + Direct Phone Number */}
      <section className="py-14 sm:py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F06418]">
              <span className="w-5 h-0.5 bg-[#F06418]" />
              <span>Our Fleet</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0E223D]">
              Cars, Tempo Travellers &amp; Buses With Per-Km Tariff
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              All our cars, Force Urbania, Tempo Traveller, Mini Bus &amp; 40-Seater Luxury Bus with clear per-km rates, minimum daily kms, and direct booking on {BRAND.phoneDisplay}.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {[
              { id: 'all' as const, label: 'All Fleet (9)' },
              { id: 'sedan' as const, label: 'Sedans (4+1)' },
              { id: 'mpv' as const, label: 'SUVs (6+1)' },
              { id: 'luxury' as const, label: 'Innova & Crysta' },
              { id: 'traveller' as const, label: 'Tempo, Urbania & Buses' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFleetFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-all ${
                  fleetFilter === tab.id
                    ? 'bg-[#0E1E36] text-white shadow'
                    : 'bg-slate-100 text-[#0E223D] hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleFleet.map((car) => (
              <div
                key={car.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 bg-[#0F2137] flex items-center justify-center p-2">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-contain"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white text-[#0E223D] text-[10px] font-extrabold uppercase">
                      {car.categoryLabel}
                    </span>
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#F06418] text-white text-xs font-extrabold shadow">
                      ₹{car.outstationRatePerKm}/km
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-extrabold text-[#0E223D]">
                        {car.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 shrink-0">
                        <Users className="w-3.5 h-3.5 text-[#F06418]" /> {car.seating}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs">
                      <div>
                        <div className="text-[10px] font-bold uppercase text-slate-400">Rate Per Km</div>
                        <div className="font-extrabold text-[#F06418]">
                          ₹{car.outstationRatePerKm}/km
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase text-slate-400">Min Km / Day</div>
                        <div className="font-extrabold text-[#0E223D]">{car.minKmPerDay} km/day</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase text-slate-400">4h / 8h Local</div>
                        <div className="font-bold text-slate-700">
                          {formatINR(car.hourly4hr40km)} / {formatINR(car.hourly8hr80km)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase text-slate-400">Driver Batta</div>
                        <div className="font-bold text-slate-700">{formatINR(car.driverBatta)}/day</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {car.features.slice(0, 3).map((f) => (
                        <span
                          key={f}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md"
                        >
                          <CheckCircle2 className="w-3 h-3" /> {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 flex items-center gap-2">
                  <a
                    href={`tel:${BRAND.phoneRaw}`}
                    className="flex-1 py-2.5 px-3 rounded-full bg-[#008a00] hover:bg-[#007500] text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <Phone className="w-3.5 h-3.5 fill-white" />
                    <span>{BRAND.phoneDigitsZero}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openBooking({ vehicleId: car.id })}
                    className="flex-1 py-2.5 px-3 rounded-full bg-[#F06418] hover:bg-[#DC530A] text-white font-bold text-xs cursor-pointer shadow-xs inline-flex items-center justify-center gap-1.5"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. POPULAR OUTSTATION ROUTES */}
      <section className="py-14 sm:py-16 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F06418]">
              <span className="w-5 h-0.5 bg-[#F06418]" />
              <span>Popular Routes</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0E223D]">
              Popular Outstation Routes from Vijayawada &amp; Guntur
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Explore route-specific cab pages with trip type, distance, fixed corridor fares and instant booking options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {POPULAR_ROUTE_SPECS.slice(0, 9).map((card) => (
              <div
                key={card.slug}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs hover:shadow-md hover:border-orange-200 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-extrabold text-[#0E223D]">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{card.cardSummary}</p>
                </div>

                <Link
                  to={`/routes/${card.slug}`}
                  className="text-xs sm:text-sm font-bold text-[#F06418] hover:text-[#DC530A] inline-flex items-center gap-1"
                >
                  <span>View route &amp; calculate rate →</span>
                </Link>
              </div>
            ))}
          </div>

          {/* Live Route Fare Calculator right inside Popular Routes */}
          <div id="calculate-fare" className="pt-4">
            <RouteFareCalculator />
          </div>
        </div>
      </section>

      {/* 7. ORANGE STATS BANNER — Matches Screenshot 9 */}
      <section className="bg-[#F06418] text-white py-10 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { value: BRAND.verifiedVehicles, label: 'Cars & Buses' },
            { value: BRAND.happyTravelers, label: 'Happy Passengers' },
            { value: '4.9', label: 'Average Rating' },
            { value: BRAND.yearsExperience, label: 'Years in Business' },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                {stat.value}
              </div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-white/90">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. BOOK IN 3 STEPS — Matches Screenshot 9 */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F06418]">
              <span className="w-5 h-0.5 bg-[#F06418]" />
              <span>Book in 3 Steps</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0E223D]">
              Simple, fast and reliable
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              From enquiry to drop, we keep it transparent.
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="hidden md:block absolute top-6 left-[18%] right-[18%] border-t-2 border-dashed border-slate-200 pointer-events-none" />
            {[
              {
                step: '1',
                bg: 'bg-[#0E1E36]',
                title: 'Tell us your trip',
                desc: 'Choose your route, date and car or bus preference in seconds.',
              },
              {
                step: '2',
                bg: 'bg-[#F06418]',
                title: 'Get an estimated price',
                desc: 'We share a transparent estimate or fixed corridor fare with zero hidden charges.',
              },
              {
                step: '3',
                bg: 'bg-[#0E1E36]',
                title: 'Ride with peace',
                desc: 'GPS-tracked vehicle with a verified driver reaches you on time.',
              },
            ].map((s) => (
              <div key={s.step} className="relative z-10 flex flex-col items-center space-y-3">
                <div
                  className={`w-12 h-12 rounded-full ${s.bg} text-white font-display font-extrabold text-base flex items-center justify-center shadow-md`}
                >
                  {s.step}
                </div>
                <h3 className="font-display text-base font-extrabold text-[#0E223D]">{s.title}</h3>
                <p className="text-xs sm:text-sm text-slate-500 max-w-xs leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. OFFERS CAROUSEL + PILGRIMAGE TOURS */}
      <PromoCarousel />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E223D]">
                Popular Pilgrimage &amp; Tour Packages
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Tirupati, Srisailam, Vizag–Araku &amp; Amaravati Heritage packages with vetted chauffeurs.
              </p>
            </div>
            <Link
              to="/tariff"
              className="px-5 py-2 rounded-full bg-[#0E1E36] text-white font-bold text-xs"
            >
              Full Tariff Chart
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TOUR_HIGHLIGHTS.map((tour) => (
              <div
                key={tour.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 bg-[#0F2137] flex items-center justify-center p-2">
                    <img
                      src={tour.image}
                      alt={tour.title}
                      className="w-full h-full object-contain"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#F06418] text-white text-[10px] font-extrabold uppercase">
                      {tour.badge}
                    </span>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <div className="text-[11px] font-bold text-[#F06418]">{tour.duration}</div>
                    <h3 className="font-display text-sm font-extrabold text-[#0E223D]">
                      {tour.title}
                    </h3>
                    <p className="text-xs text-slate-500">{tour.highlights}</p>
                  </div>
                </div>
                <div className="px-4 pb-4 flex items-center justify-between">
                  <span className="font-display text-base font-extrabold text-[#0E223D]">
                    From {formatINR(tour.startingFare)}
                  </span>
                  <button
                    type="button"
                    onClick={() => openBooking({ destination: tour.title })}
                    className="px-4 py-1.5 rounded-full bg-[#F06418] hover:bg-[#DC530A] text-white font-bold text-xs cursor-pointer"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CUSTOMER REVIEWS — Matches Screenshot 10 */}
      <section className="py-14 sm:py-16 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F06418]">
              <span className="w-5 h-0.5 bg-[#F06418]" />
              <span>What Our Passengers Say</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0E223D]">
              Customer Reviews
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex gap-0.5 text-[#F06418]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm italic text-slate-600 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <div
                    className={`w-9 h-9 rounded-full ${t.avatarBg} text-white font-bold text-xs flex items-center justify-center shrink-0`}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm text-[#0E223D]">{t.name}</div>
                    <div className="text-[11px] text-slate-400">{t.route}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQs — Matches Screenshot 11 */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F06418]">
              <span className="w-5 h-0.5 bg-[#F06418]" />
              <span>FAQs</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0E223D]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => (
              <div
                key={item.q}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="font-bold text-sm text-[#0E223D]">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#F06418] transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. SEO COVERAGE DIRECTORY */}
      <ServiceCoverageSeoSection />

      {/* 13. READY TO HIT THE ROAD? CTA BANNER — Matches Screenshot 12 */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F2137] via-[#0E1E36] to-[#1A2B42] p-8 sm:p-12 text-white shadow-2xl">
            <div className="hidden sm:block absolute -right-12 -top-12 w-72 h-72 rounded-full bg-[#F06418]/20 blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-lg space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                Ready to hit the road?
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Book your ride with us — estimated pricing, GPS-tracked cars and verified drivers who care.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="px-6 py-2.5 rounded-full bg-[#F06418] hover:bg-[#DC530A] text-white font-bold text-sm shadow-md cursor-pointer transition-colors"
                >
                  Book Now
                </button>
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="px-6 py-2.5 rounded-full border border-white/35 hover:bg-white/10 text-white font-bold text-sm transition-colors"
                >
                  Call {BRAND.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
