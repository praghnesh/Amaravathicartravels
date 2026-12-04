import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Plane, Car, Navigation, ArrowUpRight } from 'lucide-react';
import {
  AIRPORT_SEO_KEYWORDS,
  CITY_TAXI_KEYWORDS,
  FLEET_RENTAL_SEO_KEYWORDS,
  HYDERABAD_CORRIDOR_ROUTES,
  SeoNavItem,
  VIJAYAWADA_CORRIDOR_ROUTES,
} from '../data/seoCoverage';
import { saveBookingDraft } from '../utils/bookingTransfer';

export const ServiceCoverageSeoSection: React.FC = () => {
  const navigate = useNavigate();

  const handleItemClick = (item: SeoNavItem) => {
    const pickupPoint = item.pickup || 'Vijayawada';
    const destPoint =
      item.destination || (pickupPoint === 'Hyderabad' ? 'Vijayawada' : 'Hyderabad');

    saveBookingDraft({
      pickup: pickupPoint,
      destination: destPoint,
      selectedVehicleId: item.vehicleId,
      tripType: item.tripType || 'oneway',
    });

    navigate(item.to, {
      state: {
        pickup: pickupPoint,
        destination: destPoint,
        selectedVehicleId: item.vehicleId,
        tripType: item.tripType,
        fromHomeBooking: true,
      },
    });
  };

  const renderGroup = (
    title: string,
    description: string,
    icon: React.ReactNode,
    items: SeoNavItem[],
    accentClass: string
  ) => (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${accentClass}`}>
          {icon}
        </div>
        <div>
          <h3 className="font-display text-lg sm:text-xl font-black text-slate-900">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => handleItemClick(item)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-50 hover:bg-amber-50 border border-slate-200 hover:border-amber-400 text-slate-700 hover:text-amber-900 text-xs font-semibold transition-all cursor-pointer group"
          >
            <span>{item.label}</span>
            <ArrowUpRight className="w-3 h-3 text-slate-400 group-hover:text-amber-600 transition-colors" />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <section
      aria-label="Service Locations, Airport Cabs, Luxury Fleet & Intercity Routes"
      className="py-12 sm:py-16 bg-slate-100/80 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-amber-800 text-xs font-extrabold uppercase tracking-wider shadow-xs">
            <MapPin className="w-3.5 h-3.5 text-amber-600" />
            AP &amp; Telangana Cab Directory
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Trusted Car Travels, Airport Cabs &amp; Intercity Taxi Routes
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Whether you are looking for the best car travels in Vijayawada, Guntur, Tenali, Eluru, Machilipatnam, Nuzvid, or Hyderabad — or need Shamshabad &amp; Vijayawada Airport cabs, corporate cab booking, Innova Crysta 7-seater luxury vehicles, 12 &amp; 16-seater Force Urbania, Tempo Traveller, or 24-seater Mini Bus rentals — tap any service or route below for instant dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {renderGroup(
            'City Car Travels, Taxi Service & Corporate Cabs',
            '24/7 local and outstation cab booking in Vijayawada, Guntur, Tenali, Eluru, Machilipatnam, Nuzvid, Amaravati & Hyderabad, plus dedicated corporate cab booking.',
            <MapPin className="w-5 h-5" />,
            CITY_TAXI_KEYWORDS,
            'bg-amber-50 text-amber-700 border border-amber-200'
          )}

          {renderGroup(
            'Vijayawada (VGA) & Hyderabad Shamshabad (RGIA) Airport Cabs',
            'On-time Vijayawada Airport taxi service, Hyderabad Airport car travels & Shamshabad Airport cab booking with live flight tracking and zero surge pricing.',
            <Plane className="w-5 h-5" />,
            AIRPORT_SEO_KEYWORDS,
            'bg-sky-50 text-sky-700 border border-sky-200'
          )}

          {renderGroup(
            'Luxury Cars, Innova Crysta, Force Urbania & 24-Seater Mini Bus',
            'Rent 7 seater luxury vehicles, Innova Crysta, Vijayawada luxury cars, Tempo Traveller, 12 & 16-seater Force Urbania (Urbaniya), and 24-seater mini bus for local travel & weddings.',
            <Car className="w-5 h-5" />,
            FLEET_RENTAL_SEO_KEYWORDS,
            'bg-emerald-50 text-emerald-700 border border-emerald-200'
          )}

          {renderGroup(
            'Hyderabad ⇄ Andhra Pradesh Intercity Taxi Corridors',
            'Direct one-way & round-trip cabs from Hyderabad to Vijayawada, Guntur, Rajahmundry, Eluru, Tenali, Bapatla, Ongole, Tanuku, Tadepalligudem, Machilipatnam, Gudivada, Tirupati, Bengaluru, Chennai & Srisailam.',
            <Navigation className="w-5 h-5" />,
            HYDERABAD_CORRIDOR_ROUTES,
            'bg-purple-50 text-purple-700 border border-purple-200'
          )}
        </div>

        {renderGroup(
          'Vijayawada One-Way & Outstation Cab Routes',
          'Popular cab routes starting from or arriving in Vijayawada — Tirupati, Chennai, Rajahmundry, Ongole, Bhimavaram, Eluru, Tadepalligudem, Tanuku & Srisailam with transparent fixed/per-km fares.',
          <Navigation className="w-5 h-5" />,
          VIJAYAWADA_CORRIDOR_ROUTES,
          'bg-amber-50 text-amber-700 border border-amber-200'
        )}
      </div>
    </section>
  );
};
