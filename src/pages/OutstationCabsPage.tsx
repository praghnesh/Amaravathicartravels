import React from 'react';
import { MapPin } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { BookingWidget } from '../components/BookingWidget';
import { POPULAR_ROUTES } from '../data/routes';
import { formatINR } from '../config/brand';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const OutstationCabsPage: React.FC = () => {
  const { openBooking } = useBookingModal();

  usePageSeo({
    title: 'Outstation Cabs Vijayawada | One-Way & Round-Trip to Hyderabad, Tirupati, Vizag & Chennai',
    description:
      'Book affordable one-way & round-trip outstation cabs from Vijayawada & Guntur to Hyderabad, Tirupati, Visakhapatnam (Vizag), Chennai, Rajahmundry, Ongole, Bengaluru & Srisailam.',
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      <PageBanner
        badge="One-Way Drops & Round Trips"
        title="Outstation Cabs from Vijayawada, Guntur & Hyderabad"
        subtitle="GPS-tracked sedans, Ertiga, Innova Crysta & group coaches with verified highway drivers and transparent upfront pricing."
        icon={<MapPin className="w-3.5 h-3.5" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5">
          <BookingWidget />
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {POPULAR_ROUTES.map((r) => (
            <div key={r.id} className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-amber-700 uppercase">
                  {r.distanceKm} km • {r.highway}
                </div>
                <h2 className="font-display text-base font-black text-slate-900">
                  {r.from} ⇄ {r.to}
                </h2>
                <p className="text-xs text-slate-600">{r.highlights}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Starts From</span>
                  <strong className="font-display text-lg text-slate-900">{formatINR(r.oneWayStarting)}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => openBooking({ mode: 'outstation', pickup: r.from, destination: r.to })}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
