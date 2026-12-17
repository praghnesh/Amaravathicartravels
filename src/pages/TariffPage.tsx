import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Info, CheckCircle2 } from 'lucide-react';
import { FLEET } from '../data/fleet';
import { POPULAR_ROUTE_SPECS } from '../data/popularRoutesData';
import { BRAND, formatINR } from '../config/brand';
import { RouteFareCalculator } from '../components/RouteFareCalculator';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

type TariffTab = 'oneway' | 'roundtrip' | 'local';

export const TariffPage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const [activeTab, setActiveTab] = useState<TariffTab>('oneway');

  usePageSeo({
    title: 'Transparent Cab & Bus Tariff Chart | Vijayawada & Guntur Rates — Amaravathi Car Travels',
    description:
      'Compare One Way, Round Trip, and Local Hourly (4h/6h/8h/10h/12h) cab fares in Vijayawada & Guntur. Fixed Hyderabad ⇄ Vijayawada & Guntur rates: Sedan ₹5,000, SUV ₹6,000, Innova ₹8,000, Crysta ₹8,500.',
    keywords:
      'Vijayawada cab tariff, Vijayawada taxi service, Hyderabad to Vijayawada cab rates, Guntur to Hyderabad cab rates, Innova Crysta tariff, Force Urbania rental rate, Mini bus rate per km Vijayawada',
  });

  const oneWayRows = [
    {
      route: 'Hyderabad to Vijayawada',
      dzire: '₹5,000',
      etios: '₹5,000',
      ertiga: '₹6,000',
      innova: '₹8,000',
      crysta: '₹8,500',
      coaches: 'Per Km',
      from: 'Hyderabad',
      to: 'Vijayawada',
    },
    {
      route: 'Vijayawada to Hyderabad',
      dzire: '₹5,000',
      etios: '₹5,000',
      ertiga: '₹6,000',
      innova: '₹8,000',
      crysta: '₹8,500',
      coaches: 'Per Km',
      from: 'Vijayawada',
      to: 'Hyderabad',
    },
    {
      route: 'Hyderabad to Guntur',
      dzire: '₹5,000',
      etios: '₹5,000',
      ertiga: '₹6,000',
      innova: '₹8,000',
      crysta: '₹8,500',
      coaches: 'Per Km',
      from: 'Hyderabad',
      to: 'Guntur',
    },
    {
      route: 'Guntur to Hyderabad',
      dzire: '₹5,000',
      etios: '₹5,000',
      ertiga: '₹6,000',
      innova: '₹8,000',
      crysta: '₹8,500',
      coaches: 'Per Km',
      from: 'Guntur',
      to: 'Hyderabad',
    },
    {
      route: 'Vijayawada to Tirupati',
      dzire: '₹8,700',
      etios: '₹8,700',
      ertiga: '₹11,900',
      innova: '₹12,500',
      crysta: '₹13,500',
      coaches: 'Per Km',
      from: 'Vijayawada',
      to: 'Tirupati',
    },
    {
      route: 'Vijayawada to Vizag',
      dzire: '₹7,500',
      etios: '₹7,500',
      ertiga: '₹10,500',
      innova: '₹11,200',
      crysta: '₹12,000',
      coaches: 'Per Km',
      from: 'Vijayawada',
      to: 'Visakhapatnam',
    },
    {
      route: 'Vijayawada to Chennai',
      dzire: '₹9,600',
      etios: '₹9,600',
      ertiga: '₹13,200',
      innova: '₹13,800',
      crysta: '₹14,900',
      coaches: 'Per Km',
      from: 'Vijayawada',
      to: 'Chennai',
    },
    {
      route: 'Vijayawada - Rajahmundry',
      dzire: '₹3,999',
      etios: '₹3,999',
      ertiga: '₹5,499',
      innova: '₹6,499',
      crysta: '₹7,499',
      coaches: 'Per Km',
      from: 'Vijayawada',
      to: 'Rajahmundry',
    },
  ];

  const fixedSpecs = POPULAR_ROUTE_SPECS.filter((r) => Boolean(r.fixedRates));

  return (
    <div>
      {/* Top Royal Blue Header Banner */}
      <section className="bg-[#001B8E] text-white py-12 sm:py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-blue-200">
            <span className="w-5 h-0.5 bg-white" />
            <span>Transparent Tariff</span>
          </div>
          <h1 className="font-condensed text-3xl sm:text-5xl font-extrabold uppercase">
            Cab, Tempo &amp; Bus Tariff Chart
          </h1>
          <div className="text-xs text-white/80 flex gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Tariff</span>
          </div>
        </div>
      </section>

      {/* Main Tabbed Tariff Matrix */}
      <section className="py-12 sm:py-14 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          {/* 3 Centered Pill Tabs — One Way | Round Trip | Local */}
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { id: 'oneway' as const, label: 'One Way' },
              { id: 'roundtrip' as const, label: 'Round Trip' },
              { id: 'local' as const, label: 'Local (4h–12h)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2.5 rounded-xs text-xs sm:text-sm font-bold cursor-pointer transition-all border ${
                  activeTab === tab.id
                    ? 'bg-[#001B8E] text-white border-[#001B8E] shadow-xs'
                    : 'bg-white text-neutral-900 border-slate-200 hover:border-[#001B8E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 1. ONE WAY MATRIX */}
          {activeTab === 'oneway' && (
            <div className="bg-white rounded-sm overflow-hidden border border-slate-200 shadow-sm">
              <div className="bg-[#001B8E] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display font-extrabold text-sm sm:text-base">One Way Fares</h2>
                <span className="text-[11px] sm:text-xs text-white/85">
                  Fixed Highway Corridors (Promo One-Way drops start from ₹4,999/-) • No hidden AC fees
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[780px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                      <th className="py-3.5 px-5 font-extrabold">Route</th>
                      <th className="py-3.5 px-4 font-extrabold">Dzire</th>
                      <th className="py-3.5 px-4 font-extrabold">Etios</th>
                      <th className="py-3.5 px-4 font-extrabold">Ertiga</th>
                      <th className="py-3.5 px-4 font-extrabold">Innova</th>
                      <th className="py-3.5 px-4 font-extrabold">Innova Crysta</th>
                      <th className="py-3.5 px-4 font-extrabold">Urbania / Bus</th>
                      <th className="py-3.5 px-4 font-extrabold text-right">Book</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                    {oneWayRows.map((row, idx) => (
                      <tr
                        key={row.route}
                        className={idx % 2 === 1 ? 'bg-blue-50/40' : 'bg-white'}
                      >
                        <td className="py-4 px-5 font-extrabold text-neutral-950">{row.route}</td>
                        <td className="py-4 px-4 font-extrabold text-[#001B8E]">{row.dzire}</td>
                        <td className="py-4 px-4 font-extrabold text-[#001B8E]">{row.etios}</td>
                        <td className="py-4 px-4 font-extrabold text-[#001B8E]">{row.ertiga}</td>
                        <td className="py-4 px-4 font-extrabold text-[#001B8E]">{row.innova}</td>
                        <td className="py-4 px-4 font-extrabold text-[#001B8E]">{row.crysta}</td>
                        <td className="py-4 px-4 font-semibold text-slate-500">{row.coaches}</td>
                        <td className="py-4 px-4 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              openBooking({
                                mode: 'outstation',
                                tripType: 'oneway',
                                pickup: row.from,
                                destination: row.to,
                              })
                            }
                            className="px-3.5 py-1.5 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-xs cursor-pointer"
                          >
                            Book
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 2. ROUND TRIP PER-KM MATRIX */}
          {activeTab === 'roundtrip' && (
            <div className="bg-white rounded-sm overflow-hidden border border-slate-200 shadow-sm">
              <div className="bg-[#001B8E] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display font-extrabold text-sm sm:text-base">
                  Round Trip &amp; Outstation Coach Tariff
                </h2>
                <span className="text-[11px] sm:text-xs text-white/85">
                  Clear per-km rates + Min Km/day • Tolls &amp; parking actuals
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                      <th className="py-3.5 px-5 font-extrabold">Vehicle</th>
                      <th className="py-3.5 px-4 font-extrabold">Seating</th>
                      <th className="py-3.5 px-4 font-extrabold">Per Km Rate</th>
                      <th className="py-3.5 px-4 font-extrabold">Min Km / Day</th>
                      <th className="py-3.5 px-4 font-extrabold">Driver Batta</th>
                      <th className="py-3.5 px-4 font-extrabold text-right">Book</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                    {FLEET.map((car, idx) => (
                      <tr key={car.id} className={idx % 2 === 1 ? 'bg-blue-50/40' : 'bg-white'}>
                        <td className="py-4 px-5 font-extrabold text-neutral-950">{car.name}</td>
                        <td className="py-4 px-4 font-semibold text-slate-600">{car.seating}</td>
                        <td className="py-4 px-4 font-extrabold text-[#001B8E]">₹{car.outstationRatePerKm}/km</td>
                        <td className="py-4 px-4 font-semibold text-neutral-950">{car.minKmPerDay} km/day</td>
                        <td className="py-4 px-4 font-bold text-neutral-950">{formatINR(car.driverBatta)}/day</td>
                        <td className="py-4 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => openBooking({ mode: 'outstation', tripType: 'roundtrip', vehicleId: car.id })}
                            className="px-4 py-1.5 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-xs cursor-pointer"
                          >
                            Book
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. LOCAL HOURLY PACKAGES MATRIX */}
          {activeTab === 'local' && (
            <div className="bg-white rounded-sm overflow-hidden border border-slate-200 shadow-sm">
              <div className="bg-[#001B8E] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display font-extrabold text-sm sm:text-base">
                  Local Hourly Rentals (4h / 6h / 8h / 10h / 12h)
                </h2>
                <span className="text-[11px] sm:text-xs text-white/85">
                  Vijayawada, Benz Circle, Guntur &amp; Amaravati city limits
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                      <th className="py-3.5 px-5 font-extrabold">Vehicle</th>
                      <th className="py-3.5 px-4 font-extrabold">4h / 40km</th>
                      <th className="py-3.5 px-4 font-extrabold">6h / 60km</th>
                      <th className="py-3.5 px-4 font-extrabold">8h / 80km</th>
                      <th className="py-3.5 px-4 font-extrabold">10h / 100km</th>
                      <th className="py-3.5 px-4 font-extrabold">12h / 120km</th>
                      <th className="py-3.5 px-4 font-extrabold">Extra Km / Hr</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                    {FLEET.map((car, idx) => (
                      <tr key={car.id} className={idx % 2 === 1 ? 'bg-blue-50/40' : 'bg-white'}>
                        <td className="py-4 px-5 font-extrabold text-neutral-950">{car.shortName}</td>
                        <td className="py-4 px-4 font-extrabold text-[#001B8E]">{formatINR(car.hourly4hr40km)}</td>
                        <td className="py-4 px-4 font-extrabold text-[#001B8E]">{formatINR(car.hourly6hr60km)}</td>
                        <td className="py-4 px-4 font-extrabold text-[#22A84A]">{formatINR(car.hourly8hr80km)}</td>
                        <td className="py-4 px-4 font-extrabold text-[#001B8E]">{formatINR(car.hourly10hr100km)}</td>
                        <td className="py-4 px-4 font-extrabold text-[#001B8E]">{formatINR(car.hourly12hr120km)}</td>
                        <td className="py-4 px-4 text-slate-600 font-semibold">
                          ₹{car.extraKmRate}/km • {formatINR(car.extraHrRate)}/hr
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Fixed Hyderabad <-> Vijayawada & Guntur Corridor Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {fixedSpecs.map((r) => (
              <div key={r.slug} className="bg-white rounded-sm p-5 border border-slate-200 shadow-xs space-y-3">
                <div className="text-[11px] font-bold uppercase text-[#001B8E]">{r.distanceKm} km Corridor</div>
                <h3 className="font-display text-base font-extrabold text-neutral-950">{r.title}</h3>
                {r.fixedRates && (
                  <div className="text-xs space-y-1 text-slate-600">
                    <div className="flex justify-between"><span>Sedan</span><strong className="text-neutral-950">{formatINR(r.fixedRates.sedan)}</strong></div>
                    <div className="flex justify-between"><span>SUV Ertiga</span><strong className="text-neutral-950">{formatINR(r.fixedRates.suv)}</strong></div>
                    <div className="flex justify-between"><span>Innova</span><strong className="text-neutral-950">{formatINR(r.fixedRates.innova)}</strong></div>
                    <div className="flex justify-between"><span>Innova Crysta</span><strong className="text-[#001B8E]">{formatINR(r.fixedRates.crysta)}</strong></div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Live Route & Rate Calculator */}
          <RouteFareCalculator />

          {/* Billing Clarity Info */}
          <div className="bg-white rounded-sm p-6 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-[#001B8E]">
                <Info className="w-4 h-4" />
                <span>Billing Clarity Guarantee</span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-slate-600 pt-1">
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Zero extra AC fee</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> FASTag tolls &amp; state permit at actuals</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> GST invoice on request</span>
              </div>
            </div>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-5 py-2.5 bg-[#001B8E] hover:bg-[#001366] text-white font-bold text-xs inline-flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 fill-white" />
              <span>Call {BRAND.phoneDisplay}</span>
            </a>
          </div>

          {/* "Not sure about the fare?" Dark CTA Banner */}
          <div className="relative overflow-hidden rounded-sm bg-[#0B0B0B] p-8 sm:p-12 text-white shadow-xl">
            <div className="relative z-10 max-w-lg space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                Not sure about the fare?
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Get a custom quote for your route and trip type. We&rsquo;ll get back to you within minutes.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="px-6 py-2.5 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-sm cursor-pointer shadow-md"
                >
                  Book Now
                </button>
                <Link
                  to="/contact"
                  className="px-6 py-2.5 border border-white/35 hover:bg-white/10 text-white font-bold text-sm"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
