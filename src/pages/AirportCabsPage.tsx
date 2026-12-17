import React from 'react';
import { Plane, CheckCircle2 } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { BookingWidget } from '../components/BookingWidget';
import { ServiceCoverageSeoSection } from '../components/ServiceCoverageSeoSection';
import { FLEET } from '../data/fleet';
import { formatINR } from '../config/brand';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const AirportCabsPage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const airportVehicles = FLEET.filter((v) => v.airportAvailable);

  usePageSeo({
    title: 'Vijayawada Airport (VGA) & Hyderabad Shamshabad Airport (RGIA) Cabs | Amaravathi Car Travels',
    description:
      'On-time 24/7 Vijayawada Gannavaram Airport (VGA) & Hyderabad Shamshabad Airport (RGIA) taxi service with flight tracking and zero surge charges.',
    keywords:
      'Vijayawada airport Cabs, Vijayawada airport car travels, Vijayawada Airport taxi service, Hyderabad airport Cabs, Hyderabad airport car travels, Hyderabad Airport taxi service, Hyderabad airport rental cars, Shamshabad Airport Cabs, Shamshabad Airport taxi service, Shamshabad Airport cab booking',
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      <PageBanner
        badge="24/7 Airport Taxi • VGA & RGIA Shamshabad"
        title="Guaranteed On-Time Airport Pickup & Drop"
        subtitle="Doorstep airport cabs connecting Vijayawada, Guntur, Amaravati, Tenali & Hyderabad with live flight tracking and 60 minutes complimentary waiting."
        icon={<Plane className="w-3.5 h-3.5" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5">
          <BookingWidget />
        </div>
        <div className="lg:col-span-7 space-y-4">
          {airportVehicles.map((car) => (
            <div key={car.id} className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <img src={car.image} alt={car.name} className="w-24 h-16 rounded-xs object-contain bg-slate-950 shrink-0" />
                <div className="min-w-0">
                  <h2 className="font-display font-extrabold text-base text-neutral-950">{car.name}</h2>
                  <div className="text-xs text-slate-500">{car.seating} • {car.luggage}</div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 mt-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Flight Tracked • 60 Min Free Wait
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[10px] font-bold text-slate-400 uppercase">VGA Airport From</div>
                <div className="font-display text-lg font-extrabold text-[#001B8E]">{formatINR(car.airportDropFare)}</div>
                <button
                  type="button"
                  onClick={() => openBooking({ mode: 'airport', vehicleId: car.id })}
                  className="mt-1.5 px-4 py-2 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-xs cursor-pointer"
                >
                  Book Transfer
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ServiceCoverageSeoSection />
    </div>
  );
};
