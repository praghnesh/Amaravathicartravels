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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h2 className="font-display text-[26px] sm:text-4xl font-extrabold text-neutral-950">
            Service Hubs, Airport Cabs &amp; Intercity Taxi Network
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Best car travels in Vijayawada, Guntur, Tenali, Eluru, Machilipatnam, Nuzvid &amp; Hyderabad. Tap any city, airport, luxury vehicle, or highway route below to book instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {groups.map((grp) => (
            <div key={grp.title} className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5">
                {grp.icon}
                <h3 className="font-display text-xl sm:text-2xl font-black text-slate-900">
                  {grp.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {grp.items.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleClick(item)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xs bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-[#001B8E] text-lg sm:text-xl font-semibold text-neutral-800 hover:text-[#001B8E] text-left leading-snug max-w-full cursor-pointer transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Comprehensive Semantic On-Page SEO Directory Note */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3 text-base sm:text-[17px] text-slate-600 leading-relaxed">
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-neutral-900">
            24/7 Local Car Travels, Shamshabad &amp; Vijayawada Airport Taxis, Tempo Travellers &amp; Mini Bus Service
          </h3>
          <p>
            Looking for reliable <strong>car travels near me</strong>, <strong>taxi service near me</strong>, or{' '}
            <strong>best car travels in Vijayawada</strong>? Amaravathi Car Travels operates 24/7 across{' '}
            <strong>Vijayawada tours and travels</strong>, <strong>Guntur car travels</strong>,{' '}
            <strong>Car travels in Tenali</strong>, <strong>Eluru</strong>, <strong>Machilipatnam</strong>,{' '}
            <strong>Nuzvid</strong>, and <strong>Hyderabad car travels</strong> — including{' '}
            <strong>corporate cab booking</strong>, <strong>Vijayawada airport cabs</strong>,{' '}
            <strong>Hyderabad airport rental cars</strong>, and <strong>Shamshabad Airport cab booking</strong>.
          </p>
          <p>
            Choose our <strong>Innova taxi service</strong>, <strong>Innova Crysta rental service</strong>,{' '}
            <strong>7 seater luxury vehicles</strong>, <strong>12 seater / 16 seater Force Urbania (Urbaniya)</strong>,{' '}
            <strong>Tempo Traveller hire Vijayawada</strong>, <strong>24 seater AC mini bus</strong>, and{' '}
            <strong>40 seater luxury bus</strong> for direct intercity routes between{' '}
            <strong>Hyderabad ⇄ Vijayawada</strong>, <strong>Guntur ⇄ Hyderabad</strong>,{' '}
            <strong>Tirupati</strong>, <strong>Bengaluru</strong>, <strong>Chennai</strong>,{' '}
            <strong>Ongole</strong>, <strong>Rajahmundry</strong>, <strong>Bhimavaram</strong>,{' '}
            <strong>Tadepalligudem</strong>, <strong>Tanuku</strong>, <strong>Bapatla</strong>,{' '}
            <strong>Gudivada</strong>, and <strong>Srisailam</strong>.
          </p>
        </div>
      </div>
    </section>
  );
};
