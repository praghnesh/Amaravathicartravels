import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Plane,
  ShieldCheck,
  TrainFront,
  Zap,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl, formatINR } from '../config/brand';
import { FLEET, Vehicle } from '../data/fleet';
import {
  VIJAYAWADA_CAR_SERVICE_OFFERINGS,
  VIJAYAWADA_ONLY_ROUTES,
  VIJAYAWADA_TAXI_FAQS,
  VIJAYAWADA_TAXI_REVIEWS,
} from '../data/vijayawadaData';
import {
  HomeTwoFooter,
  HomeTwoHeader,
  HomeTwoMobileBar,
} from '../components/HomeTwoChrome';
import {
  HomeTwoContactSection,
  HomeTwoFaqSection,
  HomeTwoFleetSection,
  HomeTwoReviewsSection,
  VijayawadaRoutesGrid,
  VijayawadaZonesGrid,
} from '../components/HomeTwoSections';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

type TaxiTariffTab = '4h' | '6h' | '8h' | '10h' | '12h' | 'vga';

const TARIFF_TABS: { id: TaxiTariffTab; label: string; sub: string }[] = [
  { id: '4h', label: '4 Hrs / 40 Km', sub: 'Quick Vijayawada city errands' },
  { id: '6h', label: '6 Hrs / 60 Km', sub: 'Half-day office or shopping taxi' },
  { id: '8h', label: '8 Hrs / 80 Km', sub: 'Full-day Vijayawada city car service' },
  { id: '10h', label: '10 Hrs / 100 Km', sub: 'Extended meetings & hospital rounds' },
  { id: '12h', label: '12 Hrs / 120 Km', sub: 'Weddings, VIP guests & city events' },
  { id: 'vga', label: 'Gannavaram Airport (VGA)', sub: 'Direct Vijayawada ↔ Airport taxi drops' },
];

const OFFERING_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'vja-airport-vga': Plane,
  'vja-railway-pnbs': TrainFront,
  'vja-hourly-taxi': Clock,
  'vja-corporate-industrial': Building2,
  'vja-hospital-family': ShieldCheck,
  'vja-express-outstation': Zap,
};

function getVehicleSlabPrice(car: Vehicle, tab: TaxiTariffTab): number {
  switch (tab) {
    case '4h':
      return car.hourly4hr40km;
    case '6h':
      return car.hourly6hr60km;
    case '8h':
      return car.hourly8hr80km;
    case '10h':
      return car.hourly10hr100km;
    case '12h':
      return car.hourly12hr120km;
    case 'vga':
      return car.airportDropFare;
  }
}

export const VijayawadaCarServicesTaxiPage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const [tariffTab, setTariffTab] = useState<TaxiTariffTab>('8h');

  usePageSeo({
    title:
      'Vijayawada Car Services & Vijayawada Car Taxi | 24/7 Local, Airport & Hourly Cabs — Amaravathi',
    description:
      'Vijayawada Car Services & Vijayawada Car Taxi — 15–25 min cab dispatch across Benz Circle, Kanuru, Patamata, One Town & Auto Nagar. Gannavaram Airport (VGA) taxis from ₹800, 4h–12h hourly car rentals & Railway Station pickups. Call +91 93935 91444.',
    keywords:
      'Vijayawada Car Services, Vijayawada Car Taxi, Vijayawada cab service, Gannavaram Airport taxi Vijayawada, Vijayawada local hourly cab rental, Railway station BZA taxi',
  });

  const openVijayawadaTaxiBooking = () => {
    openBooking({
      mode: 'local',
      pickup: 'Benz Circle, Vijayawada',
    });
  };

  const activeTabMeta = TARIFF_TABS.find((t) => t.id === tariffTab) || TARIFF_TABS[2];
  const visibleTariffVehicles =
    tariffTab === 'vga' ? FLEET.filter((car) => car.airportDropFare > 0) : FLEET;

  return (
    <div className="home-two-theme min-h-screen bg-white text-[#08172E] pb-16 lg:pb-0">
      <HomeTwoHeader variant="dark" onBookClick={openVijayawadaTaxiBooking} />

      {/* 1. VIJAYAWADA CAR SERVICES & TAXI HERO */}
      <section className="relative bg-gradient-to-b from-[#081529] via-[#0B1C38] to-[#081529] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F36F21]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl"
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-6">
          <div className="space-y-5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-[14px] font-medium text-white/95">
              <Zap className="w-4 h-4 text-[#F36F21]" />
              <span>24/7 Vijayawada Car Services &amp; Car Taxi</span>
            </div>

            <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold text-white leading-[1.08] tracking-[-0.025em]">
              Vijayawada Car Services &amp; Vijayawada Car Taxi
            </h1>

            <p className="text-[18px] sm:text-[19px] text-slate-300 font-normal leading-[1.6] max-w-2xl">
              Fast 15–25 minute cab dispatch across every locality in Vijayawada. Book zero-surge
              local hourly taxis (4h to 12h), Gannavaram Airport (VGA) drops, Vijayawada Railway
              Station (BZA) pickups, and corporate car services.
            </p>

            {/* Vijayawada Taxi Instant Rates Strip */}
            <div className="grid grid-cols-3 gap-3 max-w-2xl pt-1">
              {[
                { label: 'VGA Airport Taxi', value: 'From ₹800' },
                { label: '4h / 40km City Taxi', value: 'From ₹1,300' },
                { label: 'Outstation Drop', value: 'From ₹13/km' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5 sm:p-4 text-left"
                >
                  <div className="text-[12px] text-slate-400 font-medium">{stat.label}</div>
                  <div className="text-[16px] sm:text-[18px] font-extrabold text-[#F36F21] mt-1">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={openVijayawadaTaxiBooking}
                className="px-6 py-3.5 rounded-xl bg-[#F36F21] hover:bg-[#e16015] text-white font-bold text-[16px] inline-flex items-center gap-2 shadow-lg shadow-orange-600/20 cursor-pointer transition-colors"
              >
                <span>Dispatch Vijayawada Taxi</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="px-6 py-3.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/15 text-white font-bold text-[16px] inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-white" />
                <span>Call 24/7 Taxi</span>
              </a>

              <a
                href={buildWhatsAppUrl(
                  `Hello ${BRAND.name}, I need a Vijayawada Car Taxi pickup right away.`
                )}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#22B14C] hover:bg-[#1c9c41] text-white font-bold text-[16px] inline-flex items-center gap-2 shadow-md transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. UNIQUE TO PAGE 2: VIJAYAWADA CAR SERVICES & CITY TAXI CATEGORIES */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D95B16]">
              ONLY IN VIJAYAWADA
            </div>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight mt-1.5">
              Dedicated Vijayawada Car Services &amp; Taxi Categories
            </h2>
            <p className="text-[16px] sm:text-[17px] text-slate-500 mt-1.5">
              Purpose-built city taxi services covering every neighborhood, industrial belt,
              hospital, railway gate and airport terminal in Vijayawada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VIJAYAWADA_CAR_SERVICE_OFFERINGS.map((service) => {
              const Icon = OFFERING_ICONS[service.id] || MapPin;
              return (
                <div
                  key={service.id}
                  className="rounded-[20px] border border-slate-200 bg-white p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-11 h-11 rounded-xl bg-[#08172E] text-[#F36F21] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-orange-50 text-[#D95B16] text-[12px] font-extrabold uppercase tracking-wide">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="text-[20px] font-extrabold text-[#08172E] leading-snug tracking-[-0.015em]">
                      {service.title}
                    </h3>

                    <p className="text-[15px] text-slate-600 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {service.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-[14px] text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#22B14C] shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[12px] text-slate-400 font-semibold uppercase">
                        Tariff
                      </div>
                      <div className="text-[17px] font-extrabold text-[#08172E]">
                        {service.startingFareLabel}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openBooking({
                          mode: service.mode,
                          tripType: service.tripType,
                          pickup: service.pickupDefault,
                          destination: service.destinationDefault,
                        })
                      }
                      className="px-4 py-2.5 rounded-xl bg-[#08172E] hover:bg-[#F36F21] text-white font-bold text-[14px] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <span>Book Taxi</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. UNIQUE TO PAGE 2: INTERACTIVE VIJAYAWADA HOURLY & AIRPORT VGA TARIFF EXPLORER */}
      <section
        id="vja-taxi-tariff"
        className="bg-[#F8FAFC] py-14 sm:py-20 border-t border-slate-100 scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-7">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D95B16]">
              TRANSPARENT VIJAYAWADA TAXI RATES
            </div>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight mt-1.5">
              Vijayawada Local Hourly &amp; Gannavaram Airport Fares
            </h2>
            <p className="text-[16px] sm:text-[17px] text-slate-500 mt-1.5">
              Select a local Vijayawada hourly slab or Gannavaram Airport (VGA) transfer to view
              exact upfront car tariffs.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {TARIFF_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTariffTab(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-[13px] sm:text-[14px] font-bold cursor-pointer border transition-colors ${
                  tariffTab === tab.id
                    ? 'bg-[#08172E] text-white border-[#08172E] shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#08172E] hover:text-[#08172E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="text-[14px] font-semibold text-slate-600">
            Showing rates for <span className="text-[#08172E] font-bold">{activeTabMeta.label}</span>{' '}
            — {activeTabMeta.sub}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleTariffVehicles.map((car) => {
              const fare = getVehicleSlabPrice(car, tariffTab);
              return (
                <div
                  key={car.id}
                  className="rounded-[20px] border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#D95B16]">
                        {car.categoryLabel} · {car.seating}
                      </span>
                      <h3 className="text-[19px] font-extrabold text-[#08172E] mt-1">{car.name}</h3>
                    </div>
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-16 h-12 rounded-lg object-cover border border-slate-100 shrink-0"
                    />
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-end justify-between gap-3">
                    <div>
                      <div className="text-[12px] text-slate-500 font-medium">
                        {activeTabMeta.label}
                      </div>
                      <div className="text-[28px] font-extrabold text-[#08172E] leading-tight">
                        {formatINR(fare)}
                      </div>
                      {tariffTab !== 'vga' ? (
                        <div className="text-[12px] text-slate-500 mt-0.5">
                          Extra: ₹{car.extraKmRate}/km · ₹{car.extraHrRate}/hr
                        </div>
                      ) : (
                        <div className="text-[12px] text-slate-500 mt-0.5">
                          Doorstep Vijayawada ↔ VGA terminal
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openBooking({
                          mode: tariffTab === 'vga' ? 'airport' : 'local',
                          tripType: tariffTab === 'vga' ? 'oneway' : undefined,
                          pickup: 'Vijayawada',
                          destination:
                            tariffTab === 'vga'
                              ? 'Gannavaram Airport (VGA)'
                              : `Vijayawada (${activeTabMeta.label})`,
                          vehicleId: car.id,
                        })
                      }
                      className="px-4 py-2.5 rounded-xl bg-[#22B14C] hover:bg-[#1a9c40] text-white font-bold text-[14px] cursor-pointer shrink-0 transition-colors"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. VIJAYAWADA-ONLY TAXI CORRIDORS */}
      <VijayawadaRoutesGrid
        id="vja-taxi-routes"
        eyebrow="VIJAYAWADA TAXI CORRIDORS"
        title="City, Airport & Highway Taxis from Vijayawada"
        subtitle="Only Vijayawada departures — book local slabs, Gannavaram Airport (VGA) drops or outstation taxis"
        routes={VIJAYAWADA_ONLY_ROUTES}
      />

      {/* 5. VIJAYAWADA FLEET (LOCAL PACKAGE FOCUS) */}
      <HomeTwoFleetSection
        id="vja-taxi-vehicles"
        title="Vijayawada Taxi Fleet"
        subtitle="Sanitized, GPS-tracked AC sedans, SUVs and group vans stationed across Vijayawada"
        pricingMode="local"
        defaultPickup="Benz Circle, Vijayawada"
      />

      {/* 6. ALL VIJAYAWADA NEIGHBORHOODS COVERAGE */}
      <VijayawadaZonesGrid
        id="vja-taxi-areas"
        eyebrow="VIJAYAWADA CITY DISPATCH"
        title="Pickup Points Across All Vijayawada Zones"
        subtitle="Select your Vijayawada pickup neighborhood to book an instant local taxi or station cab."
        actionMode="local"
      />

      {/* 7. WHY CHOOSE VIJAYAWADA CAR SERVICES & TAXI */}
      <section className="bg-[#08172E] text-white py-16 sm:py-22">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F36F21]">
              WHY VIJAYAWADA RIDERS SWITCH TO US
            </div>
            <h2 className="text-[34px] sm:text-[42px] font-extrabold tracking-[-0.025em] leading-[1.12] text-white">
              Reliable Vijayawada Car Services Without Surge or Cancellations
            </h2>
            <p className="text-[18px] text-white/95 leading-[1.65]">
              When you book <strong>Vijayawada Car Services &amp; Vijayawada Car Taxi</strong> with{' '}
              {BRAND.name}, your ride is dispatched directly from our Benz Circle control room —
              with confirmed tariff and chauffeur number sent upfront.
            </p>
            <ul className="space-y-2.5 text-[16px] text-slate-300">
              {[
                'Zero surge pricing during peak hours, rains, festivals or early 4 AM flights at VGA Airport',
                'Clean luggage-ready Toyota Etios (592L boot), Swift Dzire, Ertiga & Innova Crysta fleet',
                'Dedicated corporate GST invoices and monthly retainer cabs across Vijayawada & Amaravati',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#F36F21] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { value: '15–25m', label: 'Vijayawada Pickup Time' },
              { value: '0%', label: 'Surge Pricing Fee' },
              { value: '24/7', label: 'BZA & VGA Airport Taxi' },
              { value: BRAND.rating, label: 'Vijayawada Reviews' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 sm:p-6 space-y-1"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-[#F36F21] tracking-tight">
                  {stat.value}
                </div>
                <div className="text-[14px] font-medium text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. VIJAYAWADA TAXI REVIEWS */}
      <HomeTwoReviewsSection
        id="vja-taxi-reviews"
        title="What Vijayawada Taxi Riders Say"
        reviews={VIJAYAWADA_TAXI_REVIEWS}
      />

      {/* 9. VIJAYAWADA CAR SERVICES & TAXI FAQS */}
      <HomeTwoFaqSection
        id="vja-taxi-faq"
        eyebrow="VIJAYAWADA CAR TAXI FAQ"
        title="Frequently Asked Questions About Vijayawada Car Services & Taxi"
        items={VIJAYAWADA_TAXI_FAQS}
      />

      {/* 10. BENZ CIRCLE DISPATCH CONTACT */}
      <HomeTwoContactSection
        id="vja-taxi-contact"
        title="Contact Vijayawada Car Services & Taxi"
        subtitle="Need an urgent cab in Vijayawada? Call or WhatsApp our Benz Circle desk 24/7"
        whatsappInquiryMessage={`Hello ${BRAND.name}, I would like to book Vijayawada Car Services / Car Taxi.`}
      />

      <HomeTwoFooter />

      <HomeTwoMobileBar
        whatsappMessage={`Hello ${BRAND.name}, I need a Vijayawada Car Taxi pickup.`}
      />
    </div>
  );
};
