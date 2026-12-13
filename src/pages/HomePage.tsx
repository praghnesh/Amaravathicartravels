import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Navigation,
  IndianRupee,
  Clock,
  Car,
  Plane,
  Briefcase,
  Bus,
  MapPin,
  ArrowRight,
  Star,
  ChevronDown,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { BRAND, formatINR } from '../config/brand';
import { BookingWidget } from '../components/BookingWidget';
import { PromoCarousel } from '../components/PromoCarousel';
import { ServiceCoverageSeoSection } from '../components/ServiceCoverageSeoSection';
import { FLEET, VehicleCategory } from '../data/fleet';
import { POPULAR_ROUTES, TOUR_HIGHLIGHTS } from '../data/routes';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const HomePage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const [fleetFilter, setFleetFilter] = useState<'all' | VehicleCategory>('all');
  const [openFaq, setOpenFaq] = useState(0);

  usePageSeo({
    title:
      'Amaravathi Car Travels | Drive with Trust — Vijayawada, Guntur, Amaravati & Hyderabad Cabs',
    description:
      'Owner-operated local car rentals, outstation one-way/round-trip cabs, Gannavaram & Shamshabad airport taxis, corporate cab booking & Force Urbania / Mini Bus / 40-Seater Coach rentals. Call +91 93935 91444.',
  });

  const visibleFleet =
    fleetFilter === 'all' ? FLEET : FLEET.filter((v) => v.category === fleetFilter);

  const services = [
    {
      title: 'Local Car Rental',
      desc: 'Flexible 4h/40km, 8h/80km & 12h/120km city packages covering Benz Circle, Kanuru, Patamata, Governorpet & Amaravati.',
      icon: Car,
      to: '/local-rentals',
    },
    {
      title: 'Outstation Cabs',
      desc: 'Affordable One-Way drops & Round Trips to Hyderabad, Tirupati, Vizag, Chennai, Bengaluru & Srisailam.',
      icon: MapPin,
      to: '/outstation-cabs',
    },
    {
      title: 'Airport Taxi Service',
      desc: 'On-time flight-tracked pickups and drops for Vijayawada Airport (VGA) and Hyderabad Shamshabad Airport (RGIA).',
      icon: Plane,
      to: '/airport-cabs',
    },
    {
      title: 'Corporate Travel',
      desc: 'Executive sedans, Innova Crysta fleet, GST invoicing & dedicated monthly employee transportation.',
      icon: Briefcase,
      to: '/corporate-travel',
    },
    {
      title: 'Bus & Mini Bus Rentals',
      desc: 'Force Urbania 12/16s, Tempo Traveller, 24-Seater SML Mini Bus & 40-Seater AC Seater/Sleeper Buses.',
      icon: Bus,
      to: '/bus-and-mini-bus',
    },
  ];

  const pillars = [
    {
      title: 'Safety First',
      desc: 'Owner-operated service with police-verified, uniformed chauffeurs, sanitized cabins & clear pre-pickup driver alerts.',
      icon: ShieldCheck,
    },
    {
      title: 'No Surprises',
      desc: 'Transparent upfront tariff with zero hidden AC charges or unexpected driver batta surprises. Pay after your ride.',
      icon: IndianRupee,
    },
    {
      title: 'Real-Time GPS Tracking',
      desc: 'Every cab is GPS-tracked so passengers can share live trip tracking links with family members for total peace of mind.',
      icon: Navigation,
    },
    {
      title: '24/7 Instant Dispatch',
      desc: 'Dedicated local desk available Monday–Sunday via phone (+91 93935 91444) and WhatsApp within minutes.',
      icon: Clock,
    },
  ];

  const testimonials = [
    {
      name: 'Venkateswara Rao M.',
      route: 'Vijayawada to Hyderabad Airport',
      quote: 'Extremely punctual 4:00 AM pickup at Benz Circle. Neat Innova Crysta, polite chauffeur, and live tracking link shared directly.',
    },
    {
      name: 'Prashanth Kumar K.',
      route: 'Vijayawada to Tirupati Family Tour',
      quote: 'Transparent pricing with zero hidden toll or batta surprises. Driver knew Tirumala ghat routes very well.',
    },
    {
      name: 'Satyavati Devi N.',
      route: 'Local 8h/80km City Rental',
      quote: 'Spotlessly clean Swift Dzire for our full-day Vijayawada & Amaravati temple visits. Best car travels in Vijayawada.',
    },
  ];

  const faqs = [
    {
      q: 'How can I book car travels in Vijayawada or Guntur?',
      a: `Book directly via our "Book Your Ride" form above, call ${BRAND.phoneDisplay} (09393591444), or message on WhatsApp with your pickup point and date. Driver details arrive before pickup.`,
    },
    {
      q: 'What types of trips and vehicles are available?',
      a: 'We support 4h/8h/12h local rentals, One-Way & Round-Trip outstation cabs, VGA & Shamshabad airport taxis, and corporate accounts across Swift Dzire, Etios, Ertiga, Innova Crysta, Tempo Traveller, Force Urbania, Mini Bus & 40-Seater Buses.',
    },
    {
      q: 'Is real-time GPS tracking available during the ride?',
      a: 'Yes! All our vehicles carry GPS tracking so passengers can share live location status with family members anytime during the journey.',
    },
    {
      q: 'Do I have to pay an advance deposit to reserve a cab?',
      a: 'Zero advance deposit for standard local, airport & outstation cab bookings. Pay smoothly via UPI, Cash, or Card once your journey finishes.',
    },
  ];

  return (
    <div className="bg-slate-50">
      {/* 1. HERO SECTION + BOOKING FORM */}
      <section className="relative bg-[#090d16] text-white py-12 lg:py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={BRAND.heroBg} alt={BRAND.name} className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090d16] via-[#090d16]/90 to-[#090d16]/75" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-extrabold uppercase tracking-widest">
              {BRAND.name} • {BRAND.tagline}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-[1.1]">
              Owner-Operated Car Travels in{' '}
              <span className="text-amber-400">Vijayawada &amp; Amaravati</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              {BRAND.heroSubtitle} Serving Vijayawada, Guntur, Tenali, Eluru, Shamshabad Airport &amp; all across Hyderabad.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-1 max-w-md text-xs font-bold">
              {[
                { label: 'Safety First & Verified', icon: ShieldCheck },
                { label: 'GPS Live Tracking', icon: Navigation },
                { label: 'Transparent Upfront Fares', icon: IndianRupee },
                { label: '24/7 Direct Dispatch', icon: Clock },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.label} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5">
                    <Icon className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{b.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <BookingWidget />
          </div>
        </div>
      </section>

      {/* 2. OUR CORE SERVICES */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
              Complete Cab, Airport &amp; Group Bus Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Choose the service built for your trip — local hourly packages, airport transfers, outstation drops, corporate accounts &amp; buses.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.title}
                  to={s.to}
                  className="group bg-slate-50 hover:bg-white rounded-2xl p-5 border border-slate-200 hover:border-amber-400 hover:shadow-lg transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-base font-black text-slate-900">{s.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-black text-amber-700">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. POPULAR ROUTES & TRANSPARENT FARES */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
                Popular Routes &amp; Fixed Highway Corridors
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                One-Way Drops &amp; Round-Trip packages with transparent per-km or flat fares.
              </p>
            </div>
            <Link to="/tariff" className="px-4 py-2 rounded-xl bg-slate-900 text-amber-300 font-bold text-xs inline-flex items-center gap-1.5">
              Full Tariff Chart <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {POPULAR_ROUTES.map((r) => (
              <div
                key={r.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-amber-700 uppercase">
                    {r.distanceKm} km • {r.duration}
                  </div>
                  <h3 className="font-display text-base font-black text-slate-900">
                    {r.from} ⇄ {r.to}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{r.highlights}</p>
                  {r.fixedRates && (
                    <div className="bg-amber-50 border border-amber-200/80 rounded-xl p-2.5 text-[11px] font-bold text-slate-800 grid grid-cols-2 gap-1">
                      <span>Sedan: {formatINR(r.fixedRates.sedan)}</span>
                      <span>SUV: {formatINR(r.fixedRates.suv)}</span>
                      <span>Innova: {formatINR(r.fixedRates.innova)}</span>
                      <span>Crysta: {formatINR(r.fixedRates.crysta)}</span>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">One-Way From</div>
                    <div className="font-display text-lg font-black text-slate-900">
                      {formatINR(r.oneWayStarting)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBooking({ pickup: r.from, destination: r.to })}
                    className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer"
                  >
                    Book Route
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FLEET SHOWCASE */}
      <section className="py-12 sm:py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
              Our Verified AC Fleet
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Sedans (Dzire, Etios), 6/7-Seater SUVs (Ertiga, Innova, Crysta), Force Urbania, Tempo Traveller, Mini Bus &amp; 40-Seater Luxury Bus.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {[
              { id: 'all' as const, label: 'All Vehicles' },
              { id: 'sedan' as const, label: 'Sedans (4+1)' },
              { id: 'mpv' as const, label: 'SUVs (6+1)' },
              { id: 'luxury' as const, label: 'Innova & Crysta (7+1)' },
              { id: 'traveller' as const, label: 'Urbania, Tempo & Buses' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFleetFilter(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-all ${
                  fleetFilter === tab.id
                    ? 'bg-slate-900 text-amber-400 shadow'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleFleet.map((car) => (
              <div
                key={car.id}
                className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-200 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 bg-slate-950 flex items-center justify-center p-2">
                    <img src={car.image} alt={car.name} className="w-full h-full object-contain" />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white text-slate-900 text-[10px] font-black uppercase">
                      {car.categoryLabel}
                    </span>
                    <span className="absolute top-3 right-3 px-3 py-0.5 rounded-full bg-amber-500 text-slate-950 text-xs font-black">
                      ₹{car.outstationRatePerKm}/km
                    </span>
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-lg font-black text-slate-900">{car.name}</h3>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600">
                        <Users className="w-3.5 h-3.5 text-amber-600" /> {car.seating}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{car.idealFor}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {car.features.slice(0, 3).map((f) => (
                        <span key={f} className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                          <CheckCircle2 className="w-3 h-3" /> {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => openBooking({ vehicleId: car.id })}
                    className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer"
                  >
                    Book {car.shortName}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXCLUSIVE OFFERS CAROUSEL */}
      <PromoCarousel />

      {/* 6. WHY CHOOSE US + POPULAR PILGRIMAGE PACKAGES */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
                Why Choose {BRAND.name}?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {BRAND.tagline} — Built around safety, live GPS visibility, and crystal-clear billing.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.title} className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-2.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-700 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-base font-black text-slate-900">{p.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900 text-center">
              Popular Temple &amp; Heritage Tour Packages
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TOUR_HIGHLIGHTS.map((t) => (
                <div
                  key={t.id}
                  onClick={() => openBooking({ notes: t.title })}
                  className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 bg-slate-950 flex items-center justify-center">
                      <img src={t.image} alt={t.title} className="w-full h-full object-contain" />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase">
                        {t.badge}
                      </span>
                    </div>
                    <div className="p-4 space-y-1.5">
                      <h3 className="font-display text-sm font-black text-slate-900">{t.title}</h3>
                      <p className="text-xs text-slate-600">{t.highlights}</p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 flex items-center justify-between text-xs font-black">
                    <span className="text-amber-700">From {formatINR(t.startingFare)}</span>
                    <span className="text-slate-900 inline-flex items-center gap-1">
                      Book <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS & FAQS */}
      <section className="py-12 sm:py-16 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
              Customer Testimonials ({BRAND.rating})
            </h2>
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-5 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-display font-bold text-sm text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.route}</div>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600">“{t.quote}”</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="space-y-2.5">
              {faqs.map((f, i) => (
                <div key={f.q} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="font-display font-bold text-sm text-slate-900">{f.q}</span>
                    <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${openFaq === i ? 'rotate-180 text-amber-600' : ''}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-3">
                      {f.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CITY HUBS & ROUTE SEO DIRECTORY */}
      <ServiceCoverageSeoSection />
    </div>
  );
};
