import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { RouteFareCalculator } from '../components/RouteFareCalculator';
import { ServiceCoverageSeoSection } from '../components/ServiceCoverageSeoSection';
import { POPULAR_ROUTE_SPECS } from '../data/popularRoutesData';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const OutstationCabsPage: React.FC = () => {
  const { openBooking } = useBookingModal();

  usePageSeo({
    title: 'Outstation Cabs Vijayawada & Guntur | Fixed Hyderabad Drops & Fare Calculator — Amaravathi Car Travels',
    description:
      'Calculate and book outstation cabs from Vijayawada & Guntur to Hyderabad, Tirupati, Vizag, Chennai & Srisailam. Fixed Hyderabad corridor rates: Sedan ₹5,000, SUV ₹6,000, Innova ₹8,000, Crysta ₹8,500.',
    keywords:
      'Hyderabad to vijayawada taxi service, Vijayawada to Hyderabad cab, Vijayawada to Hyderabad Cabs, Guntur to Hyderabad taxi, Hyderabad to Guntur cab, Hyderabad to Bengaluru Cabs, Hyderabad to Tirupati Cabs, Vijayawada to Ongole taxi, Vijayawada to Rajahmundry cab, Vijayawada to Tirupati Cabs, Vijayawada to Chennai cabs, Vijayawada to Bhimavaram Cabs, Vijayawada to Eluru Cabs, Vijayawada to Srisailam cabs',
  });

  const routeCards = POPULAR_ROUTE_SPECS.filter(
    (r) => r.slug !== 'hourly-local-packages' && r.slug !== 'airport-transfer-cabs'
  );

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <PageBanner
        badge="One-Way Drops & Round Trips"
        title="Outstation Cabs from Vijayawada, Guntur & Hyderabad"
        subtitle="Select any corridor below to calculate exact vehicle fares or book directly with GPS-tracked AC cabs."
        icon={<MapPin className="w-3.5 h-3.5" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        <RouteFareCalculator />

        <div className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-950">
            All Outstation Highway Corridors
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {routeCards.map((r) => (
              <div
                key={r.slug}
                className="bg-white rounded-sm p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-[#001B8E] uppercase">
                    {r.distanceKm} km • {r.duration}
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-neutral-950">{r.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{r.cardSummary}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <Link
                    to={`/routes/${r.slug}`}
                    className="text-xs font-extrabold text-[#001B8E] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Calculate Rate</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        mode: 'outstation',
                        tripType: r.defaultTripType === 'oneway' ? 'oneway' : 'roundtrip',
                        pickup: r.from,
                        destination: r.to,
                        notes: r.title,
                      })
                    }
                    className="px-4 py-1.5 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-xs cursor-pointer"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ServiceCoverageSeoSection />
    </div>
  );
};
