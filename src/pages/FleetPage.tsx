import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Briefcase,
  Snowflake,
  CheckCircle2,
  Bus,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { FLEET, Vehicle } from '../data/fleet';
import { BRAND, formatINR } from '../config/brand';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const FleetPage: React.FC = () => {
  const { openBooking } = useBookingModal();

  usePageSeo({
    title: 'Choose the Right Ride | Our Fleet — Amaravathi Car Travels',
    description:
      'Browse by vehicle category: Sedans (Swift Dzire, Toyota Etios), 6/7-Seater SUVs (Maruti Ertiga, Innova, Innova Crysta), Force Tempo Traveller, Force Urbania, SML Mini Bus & 40-Seater Luxury Bus.',
    keywords:
      'Luxury car rentals Vijayawada, Luxury cars near me, 7 seater luxury vehicles, Luxury vehicles in Vijayawada, Vijayawada luxury vehicles, Innova taxi service, Innova crysta taxi service, Innova taxi rental, Innova crysta rental service, Tempo traveller Vijayawada, Urbania 16 seater rental, 24 seater mini bus, 40 seater luxury bus Vijayawada',
  });

  const sections: { title: string; countLabel: string; items: Vehicle[] }[] = [
    {
      title: 'Sedan',
      countLabel: '2 vehicles',
      items: FLEET.filter((v) => v.category === 'sedan'),
    },
    {
      title: 'SUV & MUV (Ertiga, Innova & Crysta)',
      countLabel: '3 vehicles',
      items: FLEET.filter((v) => v.category === 'mpv' || v.category === 'luxury'),
    },
    {
      title: 'Tempo Traveller, Force Urbania & Luxury Buses',
      countLabel: '4 coaches',
      items: FLEET.filter((v) => v.category === 'traveller'),
    },
  ];

  return (
    <div>
      {/* Top Royal Blue Header */}
      <section className="bg-[#001B8E] text-white py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-blue-200">
            <span className="w-5 h-0.5 bg-white" />
            <span>Fleet</span>
          </div>
          <h1 className="font-condensed text-3xl sm:text-5xl font-extrabold uppercase max-w-xl leading-tight">
            Choose the right ride for your trip
          </h1>
          <div className="text-xs text-white/80 flex gap-2 pt-1">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Fleet</span>
          </div>
        </div>
      </section>

      {/* Browse by ride type */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="text-center sm:text-left mx-auto sm:mx-0 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#001B8E]">
                <span className="w-5 h-0.5 bg-[#001B8E]" />
                <span>Vehicle Categories</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-neutral-950">
                Browse by ride type
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Pick a vehicle and the booking form opens with that vehicle already selected.
              </p>
            </div>

            <Link
              to="/bus-and-mini-bus"
              className="mx-auto sm:mx-0 px-5 py-2.5 bg-[#001B8E] hover:bg-[#001366] text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm"
            >
              <Bus className="w-4 h-4" />
              <span>Bus &amp; Mini Bus Interior Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-12">
            {sections.map((section) => (
              <div key={section.title} className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <h3 className="font-display text-xl font-extrabold text-neutral-950">
                    {section.title}
                  </h3>
                  <span className="text-xs font-semibold text-slate-400">
                    {section.countLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.items.map((car) => {
                    const detailTo =
                      car.category === 'traveller'
                        ? `/bus-and-mini-bus?coach=${car.id}`
                        : `/car-rental?car=${car.id}`;
                    return (
                      <div
                        key={car.id}
                        className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
                      >
                        <div>
                          <Link
                            to={detailTo}
                            className="relative h-56 bg-slate-950 flex items-center justify-center p-2 group overflow-hidden"
                          >
                            <img
                              src={car.image}
                              alt={car.name}
                              className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                            />
                            <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-white text-[#001B8E] text-[10px] font-extrabold uppercase">
                              {car.categoryLabel}
                            </span>
                            <span className="absolute top-3 right-3 px-3 py-0.5 bg-[#001B8E] text-white text-xs font-extrabold shadow">
                              ₹{car.outstationRatePerKm}/km
                            </span>
                          </Link>

                          <div className="p-5 space-y-3">
                            <div>
                              <Link to={detailTo} className="hover:text-[#001B8E] transition-colors">
                                <h4 className="font-display text-lg font-extrabold text-neutral-950 hover:text-[#001B8E]">
                                  {car.name}
                                </h4>
                              </Link>
                              <p className="text-xs text-slate-600 mt-0.5">{car.idealFor}</p>
                            </div>

                          <div className="grid grid-cols-3 gap-2 bg-slate-50 border border-slate-200 rounded-xs p-2.5 text-[11px] font-bold text-slate-700">
                            <span className="inline-flex items-center gap-1">
                              <Users className="w-3.5 h-3.5 text-[#001B8E] shrink-0" />
                              {car.seating}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Briefcase className="w-3.5 h-3.5 text-[#001B8E] shrink-0" />
                              {car.luggage}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Snowflake className="w-3.5 h-3.5 text-[#001B8E] shrink-0" />
                              AC
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="bg-slate-50 rounded-xs px-3 py-2 border border-slate-100">
                              <div className="text-[10px] font-bold text-slate-400 uppercase">Per Km / Min Day</div>
                              <div className="font-extrabold text-neutral-950">
                                <span className="text-[#001B8E]">₹{car.outstationRatePerKm}/km</span> • {car.minKmPerDay} km
                              </div>
                            </div>
                            <div className="bg-slate-50 rounded-xs px-3 py-2 border border-slate-100">
                              <div className="text-[10px] font-bold text-slate-400 uppercase">Local 4h / 8h</div>
                              <div className="font-extrabold text-neutral-950">
                                {formatINR(car.hourly4hr40km)} / {formatINR(car.hourly8hr80km)}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {car.features.slice(0, 3).map((f) => (
                              <span
                                key={f}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-xs"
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
                          className="flex-1 py-2.5 px-3 bg-[#001B8E] hover:bg-[#001366] text-white font-bold text-xs inline-flex items-center justify-center gap-1.5"
                        >
                          <Phone className="w-3.5 h-3.5 fill-white" />
                          <span>{BRAND.phoneDigitsZero}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => openBooking({ vehicleId: car.id })}
                          className="flex-1 py-2.5 px-3 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-xs cursor-pointer"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
