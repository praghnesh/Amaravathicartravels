import React from 'react';
import { Clock, MapPin, Phone, Briefcase } from 'lucide-react';
import { FLEET } from '../data/fleet';
import { BRAND, formatINR } from '../config/brand';
import { PageBanner } from '../components/PageBanner';
import { ServiceCoverageSeoSection } from '../components/ServiceCoverageSeoSection';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const LocalRentalsPage: React.FC = () => {
  const { openBooking } = useBookingModal();

  usePageSeo({
    title: 'Local Car Rental in Vijayawada & Guntur (4, 6, 8, 10 & 12 Hrs) | Amaravathi Car Travels',
    description:
      'Flexible 4h/40km, 6h/60km, 8h/80km, 10h/100km & 12h/120km city cab packages in Vijayawada, Guntur & Amaravati. Sedans, Innova Crysta, Urbania & Mini Bus. Call +91 93935 91444.',
    keywords:
      'Best car travels in Vijayawada, Cab service in Vijayawada, Cab booking in Vijayawada, Cabs for Vijayawada, Taxi from Vijayawada, Car travels in Guntur, Car travels in Tenali, Corporate cab booking, Luxury car rentals Vijayawada',
  });

  return (
    <div>
      <PageBanner
        badge="Flexible 4h • 6h • 8h • 10h • 12h Packages"
        title="Local Car Rentals in Vijayawada & Guntur"
        subtitle="Shopping, client meetings, hospital visits, railway station pickups & Amaravati Secretariat trips across Benz Circle, Kanuru, Patamata, Governorpet and Guntur."
        icon={<Clock className="w-3.5 h-3.5" />}
      />

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-950">
                Hourly Local City Rental Packages
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Choose from 4 hrs (40 km), 6 hrs (60 km), 8 hrs (80 km), 10 hrs (100 km) or 12 hrs (120 km).
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {BRAND.localZones.slice(0, 6).map((z) => (
                <span
                  key={z}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-700"
                >
                  <MapPin className="w-3 h-3 text-[#001B8E]" /> {z}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FLEET.map((car) => (
              <div
                key={car.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 bg-slate-950 flex items-center justify-center p-2">
                    <img src={car.image} alt={car.name} className="w-full h-full object-contain" />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-white text-[#001B8E] text-[10px] font-extrabold uppercase">
                      {car.seating}
                    </span>
                    <span className="absolute top-3 right-3 px-3 py-0.5 bg-[#001B8E] text-white text-xs font-extrabold">
                      ₹{car.outstationRatePerKm}/km extra
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="font-display text-lg font-extrabold text-neutral-950">{car.name}</h3>
                    <div className="space-y-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xs p-3">
                      <div className="flex justify-between">
                        <span className="text-slate-600 font-semibold">4 Hrs / 40 Km</span>
                        <strong className="text-neutral-950">{formatINR(car.hourly4hr40km)}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 font-semibold">6 Hrs / 60 Km</span>
                        <strong className="text-neutral-950">{formatINR(car.hourly6hr60km)}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 font-semibold">8 Hrs / 80 Km</span>
                        <strong className="text-[#001B8E]">{formatINR(car.hourly8hr80km)}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 font-semibold">10 Hrs / 100 Km</span>
                        <strong className="text-neutral-950">{formatINR(car.hourly10hr100km)}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 font-semibold">12 Hrs / 120 Km</span>
                        <strong className="text-neutral-950">{formatINR(car.hourly12hr120km)}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 flex items-center gap-2">
                  <a
                    href={`tel:${BRAND.phoneRaw}`}
                    className="flex-1 py-2.5 bg-[#001B8E] hover:bg-[#001366] text-white font-bold text-xs inline-flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 fill-white" />
                    <span>{BRAND.phoneDigitsZero}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openBooking({ mode: 'local', vehicleId: car.id })}
                    className="flex-1 py-2.5 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-xs cursor-pointer inline-flex items-center justify-center gap-1.5"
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

      <ServiceCoverageSeoSection />
    </div>
  );
};
