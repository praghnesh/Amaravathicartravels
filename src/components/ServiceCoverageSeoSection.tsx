import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Plane, Car, Navigation, ArrowUpRight } from 'lucide-react';
import {
  AIRPORT_SEO_KEYWORDS,
  CITY_TAXI_KEYWORDS,
  FLEET_RENTAL_SEO_KEYWORDS,
  INTERCITY_ROUTE_KEYWORDS,
  SeoNavItem,
} from '../data/seoCoverage';
import { saveBookingDraft } from '../utils/bookingTransfer';

export const ServiceCoverageSeoSection: React.FC = () => {
  const navigate = useNavigate();

  const handleClick = (item: SeoNavItem) => {
    const pickup = item.pickup || 'Vijayawada';
    const destination = item.destination || (pickup === 'Hyderabad' ? 'Vijayawada' : 'Hyderabad');
    saveBookingDraft({
      pickup,
      destination,
      vehicleId: item.vehicleId,
      tripType: item.tripType || 'oneway',
    });
    navigate(item.to, { state: { pickup, destination, vehicleId: item.vehicleId, tripType: item.tripType } });
  };

  const groups = [
    {
      title: 'City Car Travels & Corporate Cab Booking',
      icon: <MapPin className="w-5 h-5 text-[#001B8E]" />,
      items: CITY_TAXI_KEYWORDS,
    },
    {
      title: 'Vijayawada (VGA) & Hyderabad Shamshabad Airport Cabs',
      icon: <Plane className="w-5 h-5 text-sky-600" />,
      items: AIRPORT_SEO_KEYWORDS,
    },
    {
      title: 'Innova Crysta, Tempo Traveller, Force Urbania & 24-Seater Mini Bus',
      icon: <Car className="w-5 h-5 text-emerald-600" />,
      items: FLEET_RENTAL_SEO_KEYWORDS,
    },
    {
      title: 'Popular Outstation & One-Way Taxi Routes',
      icon: <Navigation className="w-5 h-5 text-purple-600" />,
      items: INTERCITY_ROUTE_KEYWORDS,
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 pr-14 sm:px-6 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-950">
            Service Hubs, Airport Cabs &amp; Intercity Taxi Network
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Instant cab dispatch across Vijayawada, Amaravati, Guntur, Tenali, Eluru, Machilipatnam, Nuzvid &amp; Hyderabad. Tap any city or route below to get started.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {groups.map((grp) => (
            <div key={grp.title} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center gap-2.5">
                {grp.icon}
                <h3 className="font-display text-base sm:text-lg font-black text-slate-900">
                  {grp.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {grp.items.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleClick(item)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-xs bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-[#001B8E] text-xs font-semibold text-neutral-800 hover:text-[#001B8E] cursor-pointer transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
