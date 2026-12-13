import React from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { BookingWidget } from '../components/BookingWidget';
import { usePageSeo } from '../hooks/usePageSeo';

export const CorporateTravelPage: React.FC = () => {
  usePageSeo({
    title: 'Corporate Cab Booking in Vijayawada, Amaravati & Hyderabad | Amaravathi Car Travels',
    description:
      'Dedicated corporate cab rentals, executive Innova Crysta travel, GST billing, monthly contracts & VIP airport transfers for companies in Vijayawada, Guntur & Hyderabad.',
  });

  const perks = [
    'Monthly Billing & Proper GST Invoices for Accounts',
    'Executive Sedans, Innova Crysta & Force Urbania Coaches',
    '24/7 Priority Dispatch for Guest & Board Member Pickups',
    'GPS-Tracked Vehicles with Uniformed Chauffeurs',
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <PageBanner
        badge="Corporate Cab Booking & Executive Fleet"
        title="Seamless Corporate Mobility Solutions"
        subtitle="Reliable chauffeur-driven employee transportation, VIP guest transfers & Secretariat business travel across Vijayawada, Amaravati, Guntur & Hyderabad."
        icon={<Briefcase className="w-3.5 h-3.5" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
            Why Businesses Partner With Us
          </h2>
          <div className="space-y-3">
            {perks.map((p) => (
              <div key={p} className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-sm font-bold text-slate-800">{p}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6">
          <BookingWidget />
        </div>
      </div>
    </div>
  );
};
