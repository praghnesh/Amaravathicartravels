import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Users,
  CheckCircle2,
  Phone,
  Snowflake,
  ShieldCheck,
  Briefcase,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { FLEET } from '../data/fleet';
import { BRAND, buildWhatsAppUrl, formatINR } from '../config/brand';
import { SocialShareBar } from '../components/SocialShareBar';
import { LatestPagesStrip } from '../components/LatestPagesStrip';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const CarDetailPage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCarParam = searchParams.get('car') || 'innova-crysta';

  const cars = useMemo(() => FLEET.filter((v) => v.category !== 'traveller'), []);

  const selectedCar = useMemo(
    () => cars.find((c) => c.id === activeCarParam) || cars[cars.length - 1],
    [cars, activeCarParam]
  );

  const fixedHydRate =
    selectedCar.id === 'swift-dzire' || selectedCar.id === 'toyota-etios'
      ? 5000
      : selectedCar.id === 'maruti-ertiga'
        ? 6000
        : selectedCar.id === 'toyota-innova'
          ? 8000
          : 8500;

  usePageSeo({
    title: `${selectedCar.name} Rental in Vijayawada (${selectedCar.seating}) | ${BRAND.name}`,
    description: `Rent ${selectedCar.name} (${selectedCar.seating}) in Vijayawada & Guntur at ₹${selectedCar.outstationRatePerKm}/km, 4h–12h local hourly slabs from ${formatINR(selectedCar.hourly4hr40km)}, and fixed Hyderabad drops (${formatINR(fixedHydRate)}). Call ${BRAND.phoneDisplay}.`,
    keywords: `${selectedCar.name} Vijayawada, ${selectedCar.shortName} cab rental, Innova Crysta taxi service, Vijayawada car travels, Best car travels in Vijayawada, Hyderabad to Vijayawada ${selectedCar.name}, Guntur car travels`,
  });

  const whyChoose = [
    {
      title: 'Doorstep Pickups Across Vijayawada, Guntur & Amaravati',
      body: `Punctual pickups from Benz Circle, Kanuru, Patamata, Governorpet, Railway Station, Gannavaram Airport (VGA), Tenali, and Guntur in a clean, sanitized ${selectedCar.name}.`,
    },
    {
      title: 'Flexible Local Hourly Packages (4h / 6h / 8h / 10h / 12h)',
      body: `Book city rentals starting from ${formatINR(selectedCar.hourly4hr40km)} for 4 hrs / 40 km up to 12 hrs / 120 km for meetings, hospital visits, temple circuits, and weddings.`,
    },
    {
      title: 'Fixed Hyderabad ⇄ Vijayawada & Guntur Highway Rates',
      body: `Transparent one-way corridor fare of ${formatINR(fixedHydRate)} for ${selectedCar.name} on NH-65 to Shamshabad Airport (RGIA), HITEC City, or Secunderabad with highway-experienced chauffeurs.`,
    },
    {
      title: 'Clear Tariff & Verified Driver Before Dispatch',
      body: `Receive chauffeur phone number, RC verification, and clear per-km / batta billing (${formatINR(selectedCar.driverBatta)}/day) before starting your journey.`,
    },
    {
      title: 'Safe Chauffeur-Driven Comfort',
      body: `GPS-tracked ${selectedCar.acType} cabin with ${selectedCar.luggage} luggage space, bottled water setup, and 24/7 Benz Circle dispatch support.`,
    },
  ];

  const occasions = [
    {
      title: 'Vijayawada & Hyderabad Airport Transfers',
      desc: 'Guaranteed flight-tracked pickups and drops at Gannavaram Airport (VGA) and Hyderabad Shamshabad (RGIA) starting 24/7.',
    },
    {
      title: 'Corporate & VIP Executive Travel',
      desc: 'Chauffeur-driven sedans and Innova Crystas with monthly retainers and proper GST invoices for business visits.',
    },
    {
      title: 'Family Outstation & Temple Darshan',
      desc: 'Comfortable multi-day round trips to Tirupati Tirumala, Srisailam, Vizag, Rajahmundry, and Shirdi.',
    },
    {
      title: 'Weddings & Local City Sightseeing',
      desc: 'Dedicated bridal, relative & VIP venue transfers covering Kalyana Mandapams, Kanaka Durga Temple & Prakasam Barrage.',
    },
  ];

  return (
    <div className="bg-white text-neutral-900">
      {/* 1. CAR SWITCHER TABS + ARTICLE HERO — Matches Screenshot 2 Coach Layout */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-8 space-y-5">
        <div className="flex flex-wrap gap-2">
          {cars.map((car) => (
            <button
              key={car.id}
              type="button"
              onClick={() => setSearchParams({ car: car.id })}
              className={`px-3.5 py-1.5 text-xs font-bold border cursor-pointer transition-colors ${
                selectedCar.id === car.id
                  ? 'bg-[#001B8E] text-white border-[#001B8E]'
                  : 'bg-slate-50 text-neutral-800 border-slate-300 hover:border-[#001B8E]'
              }`}
            >
              {car.shortName}
            </button>
          ))}
          <Link
            to="/bus-and-mini-bus"
            className="px-3.5 py-1.5 text-xs font-bold border border-emerald-600 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 inline-flex items-center gap-1"
          >
            <span>Urbania / Tempo / Buses</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <h1 className="font-condensed text-[28px] sm:text-4xl font-extrabold uppercase tracking-tight text-neutral-950 leading-tight">
          {selectedCar.name.toUpperCase()} ({selectedCar.seating}) RENTAL IN VIJAYAWADA
        </h1>

        <div className="bg-slate-50 border border-slate-200 flex items-center justify-center overflow-hidden">
          <img
            src={selectedCar.image}
            alt={`${selectedCar.name} Rental in Vijayawada — ${BRAND.name}`}
            className="w-full h-auto max-h-[420px] object-contain"
          />
        </div>

        <SocialShareBar
          whatsappMessage={`Hello ${BRAND.name}, please share tariff & availability for ${selectedCar.name} (${selectedCar.seating}).`}
        />
      </section>

      {/* 2. EDITORIAL CAR ARTICLE FLOW */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-8 space-y-8">
        <div className="space-y-3">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900">
            {selectedCar.name} in Vijayawada &ndash; {BRAND.name}
          </h2>
          <p className="text-[15px] leading-relaxed text-neutral-800">
            Book a clean, air-conditioned <strong>{selectedCar.name}</strong> ({selectedCar.seating}) with{' '}
            <strong>{BRAND.name}</strong> headquartered at Benz Circle, Vijayawada. Ideal for{' '}
            {selectedCar.idealFor.toLowerCase()}, each cab includes {selectedCar.acType} cooling,{' '}
            {selectedCar.luggage} luggage space, and a police-verified chauffeur.
          </p>
        </div>

        {/* Highlights Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 border border-slate-200 p-4">
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase">Outstation Tariff</div>
            <div className="font-display text-xl font-extrabold text-[#001B8E]">
              ₹{selectedCar.outstationRatePerKm}/km
            </div>
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase">4h / 40 Km Local</div>
            <div className="font-display text-xl font-extrabold text-neutral-950">
              {formatINR(selectedCar.hourly4hr40km)}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase">Hyderabad One-Way</div>
            <div className="font-display text-xl font-extrabold text-[#22A84A]">
              {formatINR(fixedHydRate)}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase">VGA Airport Drop</div>
            <div className="font-display text-xl font-extrabold text-neutral-950">
              {formatINR(selectedCar.airportDropFare)}
            </div>
          </div>
        </div>

        {/* Why Choose Section */}
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900">
            Why Choose {selectedCar.name} for Your Journey?
          </h2>
          {whyChoose.map((item) => (
            <div key={item.title} className="space-y-1">
              <h3 className="font-display text-lg sm:text-xl font-semibold text-neutral-900">
                {item.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-neutral-800">{item.body}</p>
            </div>
          ))}
        </div>

        {/* Complete Tariff Table Card for this Car */}
        <div className="bg-slate-50 border border-slate-200 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-neutral-950">
              {selectedCar.name} Rental Tariff &amp; Hourly Slabs
            </h2>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#001B8E] bg-blue-50 border border-blue-200 px-3 py-1">
              <Users className="w-3.5 h-3.5" /> {selectedCar.seating} • Min {selectedCar.minKmPerDay} km/day
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center text-xs">
            {[
              { label: '4 Hrs / 40 Km', price: selectedCar.hourly4hr40km },
              { label: '6 Hrs / 60 Km', price: selectedCar.hourly6hr60km },
              { label: '8 Hrs / 80 Km', price: selectedCar.hourly8hr80km },
              { label: '10 Hrs / 100 Km', price: selectedCar.hourly10hr100km },
              { label: '12 Hrs / 120 Km', price: selectedCar.hourly12hr120km },
            ].map((slab) => (
              <div key={slab.label} className="bg-white border border-slate-200 p-3 space-y-1">
                <div className="text-[11px] font-bold text-slate-500 inline-flex items-center justify-center gap-1">
                  <Clock className="w-3 h-3 text-[#001B8E]" />
                  <span>{slab.label}</span>
                </div>
                <div className="font-display text-base font-extrabold text-[#001B8E]">
                  {formatINR(slab.price)}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 text-xs text-slate-700 pt-1">
            <span className="inline-flex items-center gap-1">
              <Snowflake className="w-3.5 h-3.5 text-[#001B8E]" /> {selectedCar.acType}
            </span>
            <span className="inline-flex items-center gap-1">
              <Briefcase className="w-3.5 h-3.5 text-[#001B8E]" /> {selectedCar.luggage}
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Driver Batta {formatINR(selectedCar.driverBatta)}/day
            </span>
            {selectedCar.features.map((f) => (
              <span key={f} className="inline-flex items-center gap-1 text-emerald-800 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> {f}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-5 py-3 bg-[#001B8E] hover:bg-[#001366] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Call {BRAND.phoneDigitsZero}</span>
            </a>
            <a
              href={buildWhatsAppUrl(
                `Hello ${BRAND.name}, I want to book ${selectedCar.name} (${selectedCar.seating}) at ₹${selectedCar.outstationRatePerKm}/km.`
              )}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Quote</span>
            </a>
            <button
              type="button"
              onClick={() => openBooking({ vehicleId: selectedCar.id })}
              className="px-5 py-3 border border-[#001B8E] text-[#001B8E] hover:bg-blue-50 font-bold text-xs sm:text-sm cursor-pointer"
            >
              Reserve {selectedCar.shortName}
            </button>
          </div>
        </div>

        {/* Occasions Suitable */}
        <div className="space-y-3">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900">
            Ideal Uses for {selectedCar.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {occasions.map((occ) => (
              <div key={occ.title} className="border border-slate-200 p-4 space-y-1">
                <h3 className="font-display text-base font-bold text-neutral-950">{occ.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{occ.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LatestPagesStrip />
    </div>
  );
};
