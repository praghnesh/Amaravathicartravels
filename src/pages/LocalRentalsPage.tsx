import React from 'react';
import { Clock, MapPin } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { FLEET } from '../data/fleet';
import { BRAND, formatINR } from '../config/brand';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const LocalRentalsPage: React.FC = () => {
  const { openBooking } = useBookingModal();

  usePageSeo({
    title: 'Local Car Rental in Vijayawada | 4h / 8h / 12h Hourly Cabs — Amaravathi Car Travels',
    description:
      'Flexible local car rental packages (min 4 hours / 40 km, 8 hours / 80 km, 12 hours / 120 km) around Benz Circle, Kanuru, Patamata, Governorpet, Amaravati Secretariat & Guntur.',
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      <PageBanner
        badge="Local Car Rental • Min 4 Hours"
        title="Vijayawada, Amaravati & Guntur Local Cabs"
        subtitle="Convenient hourly rental packages for city meetings, hospital visits, weddings & multi-stop errands across Benz Circle, Kanuru, Patamata, Governorpet & Amaravati."
        icon={<Clock className="w-3.5 h-3.5" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FLEET.map((car) => (
            <div key={car.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="h-48 bg-slate-950 flex items-center justify-center p-2">
                  <img src={car.image} alt={car.name} className="w-full h-full object-contain" />
                </div>
                <div className="p-5 space-y-3">
                  <h2 className="font-display text-lg font-black text-slate-900">{car.name}</h2>
                  <p className="text-xs text-slate-500">{car.seating} • Fuel &amp; Driver Batta Included</p>
                  <div className="space-y-1.5 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="flex justify-between">
                      <span>4 Hours / 40 Kms</span>
                      <strong className="text-slate-900">{formatINR(car.hourly4hr40km)}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>8 Hours / 80 Kms</span>
                      <strong className="text-slate-900">{formatINR(car.hourly8hr80km)}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>12 Hours / 120 Kms</span>
                      <strong className="text-slate-900">{formatINR(car.hourly12hr120km)}</strong>
                    </div>
                    <div className="flex justify-between text-slate-500 pt-1 border-t border-slate-200">
                      <span>Extra Km / Extra Hr</span>
                      <span>₹{car.extraKmRate}/km • ₹{car.extraHrRate}/hr</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => openBooking({ mode: 'local', vehicleId: car.id })}
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer"
                >
                  Book Local Package
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 font-display font-black text-slate-900">
            <MapPin className="w-4 h-4 text-amber-600" />
            <span>Major Local Pickup Hubs</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {BRAND.localZones.map((z) => (
              <span key={z} className="px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
                {z}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
