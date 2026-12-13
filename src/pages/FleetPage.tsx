import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, Snowflake, CheckCircle2, Bus, ArrowRight, ShieldCheck } from 'lucide-react';
import { FLEET, VehicleCategory } from '../data/fleet';
import { formatINR } from '../config/brand';
import { PageBanner } from '../components/PageBanner';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const FleetPage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const [filter, setFilter] = useState<'all' | VehicleCategory>('all');

  usePageSeo({
    title: 'Our AC Cab & Bus Fleet | Sedan, Innova Crysta, Urbania & 40-Seater Bus — Amaravathi Car Travels',
    description:
      'Explore Amaravathi Car Travels verified fleet: Swift Dzire, Toyota Etios, Maruti Ertiga, Toyota Innova, Innova Crysta, Force Tempo Traveller, 16-Seater Force Urbania, SML Mini Bus & 40-Seater Luxury Bus.',
  });

  const filtered = filter === 'all' ? FLEET : FLEET.filter((v) => v.category === filter);

  return (
    <div>
      <PageBanner
        badge="GPS-Tracked & Police-Verified Fleet"
        title="Clean, Chilled-AC Fleet for Every Group Size"
        subtitle="From solo airport sedans and executive Innova Crystas to 16-Seater Force Urbanias and 40-Seater AC Luxury Buses — owner-maintained and inspected before every dispatch."
        icon={<ShieldCheck className="w-3.5 h-3.5" />}
      />

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all' as const, label: 'All Vehicles (9)' },
                { id: 'sedan' as const, label: 'Sedans (4+1)' },
                { id: 'mpv' as const, label: 'SUVs (6+1)' },
                { id: 'luxury' as const, label: 'Innova & Crysta (7+1)' },
                { id: 'traveller' as const, label: 'Urbania, Tempo & Buses' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-all ${
                    filter === tab.id
                      ? 'bg-slate-900 text-amber-400 shadow'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <Link
              to="/bus-and-mini-bus"
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs inline-flex items-center gap-1.5"
            >
              <Bus className="w-4 h-4" />
              <span>Bus &amp; Mini Bus Interior Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((car) => (
              <div
                key={car.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 bg-slate-950 flex items-center justify-center p-2">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-contain"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white text-slate-900 text-[10px] font-black uppercase">
                      {car.categoryLabel}
                    </span>
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-black">
                      ₹{car.outstationRatePerKm}/km
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <h2 className="font-display text-lg font-black text-slate-900">{car.name}</h2>
                      <p className="text-xs text-slate-600 mt-0.5">{car.idealFor}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-[11px] font-bold text-slate-700">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        {car.seating}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        {car.luggage}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Snowflake className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        AC
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
                        <div className="text-[10px] font-bold text-slate-400 uppercase">Local 4h / 8h</div>
                        <div className="font-black text-slate-900">
                          {formatINR(car.hourly4hr40km)} / {formatINR(car.hourly8hr80km)}
                        </div>
                      </div>
                      <div className="bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
                        <div className="text-[10px] font-bold text-slate-400 uppercase">
                          {car.oneWayAvailable ? 'One-Way Rate' : 'Driver Batta'}
                        </div>
                        <div className="font-black text-slate-900">
                          {car.oneWayAvailable ? `₹${car.oneWayRatePerKm}/km` : `${formatINR(car.driverBatta)}/day`}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {car.features.map((f) => (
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
    </div>
  );
};
