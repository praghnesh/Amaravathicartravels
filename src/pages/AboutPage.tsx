import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Navigation,
  IndianRupee,
  Clock,
  Award,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { BRAND } from '../config/brand';
import { PageBanner } from '../components/PageBanner';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const AboutPage: React.FC = () => {
  const { openBooking } = useBookingModal();

  usePageSeo({
    title: 'About Us — Drive with Trust | Amaravathi Car Travels Vijayawada',
    description:
      'Owner-operated cab, Innova Crysta & luxury bus travel agency headquartered at Benz Circle, Vijayawada since 2014. GPS-tracked fleet, police-verified chauffeurs & transparent billing.',
  });

  const pillars = [
    {
      title: 'Safety First',
      desc: 'Every chauffeur undergoes police background checks, commercial licence verification, and highway defensive-driving briefing before joining our Vijayawada dispatch.',
      icon: ShieldCheck,
    },
    {
      title: 'No Surprises Billing',
      desc: 'Upfront per-km rates and fixed corridor quotes with zero hidden AC charges or last-minute driver batta changes. Pay conveniently after your trip.',
      icon: IndianRupee,
    },
    {
      title: 'Real-Time GPS Visibility',
      desc: 'Our fleet runs on 24/7 GPS monitoring with live route tracking links that solo travelers and families can share anytime.',
      icon: Navigation,
    },
    {
      title: '24/7 Direct Owner Dispatch',
      desc: 'No third-party call center scripts — reach our Benz Circle desk directly on +91 93935 91444 day or night for rapid vehicle assignment.',
      icon: Clock,
    },
  ];

  const standards = [
    'Owner-operated fleet since 2014 with clean AC sedans, SUVs, Force Urbanias & 40-Seater Coaches',
    'Driver mobile number, vehicle photo & RC details shared via WhatsApp before pickup',
    'Sanitized cabin upholstery, bottled drinking water & USB phone charging on request',
    'Dedicated flight monitoring for Gannavaram (VGA) and Hyderabad Shamshabad (RGIA) pickups',
    'Automated GST tax invoices for corporate executives, hospitals & institutional teams',
    'Local route expertise across Benz Circle, Kanuru, Amaravati, Guntur, Tenali & NH-65',
  ];

  return (
    <div>
      <PageBanner
        badge={`Trusted Since ${BRAND.foundedYear}`}
        title={`About ${BRAND.name} — ${BRAND.tagline}`}
        subtitle="Headquartered at Benz Circle, Vijayawada, we built Amaravathi Car Travels around a simple promise: verified chauffeurs, spotless AC vehicles, GPS tracking, and honest fares."
        icon={<Award className="w-3.5 h-3.5" />}
      />

      {/* Stats Strip */}
      <section className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { value: BRAND.yearsExperience, label: 'Years on Highway' },
            { value: BRAND.happyTravelers, label: 'Trips Completed' },
            { value: BRAND.verifiedVehicles, label: 'GPS-Tracked Vehicles' },
            { value: BRAND.rating, label: 'Google Customer Rating' },
          ].map((stat) => (
            <div key={stat.label} className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
              <div className="font-display text-2xl sm:text-3xl font-black text-slate-900">
                {stat.value}
              </div>
              <div className="text-xs font-bold text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Four Core Pillars */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
              Our 4 Operating Pillars
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Designed for families, corporate guests, NRIs landing at Hyderabad &amp; Gannavaram airports, and pilgrimage groups.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-black text-slate-900">{pillar.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Standards + Benz Circle Office Card */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
              How Every Dispatch Is Verified Before Pickup
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Unlike anonymous marketplace aggregators, our operations desk directly inspects vehicles and coordinates every pickup from our Benz Circle headquarters. Whether it is a 4:00 AM Gannavaram Airport drop or a 5-day Tirupati yatra in an Innova Crysta or Force Urbania, you always know who is driving you.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {standards.map((std) => (
                <div key={std} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{std}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
            <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-extrabold uppercase">
              <MapPin className="w-4 h-4" />
              <span>Head Office Dispatch</span>
            </div>
            <h3 className="font-display text-xl font-black">{BRAND.headOffice.title}</h3>
            <p className="text-sm text-slate-300">{BRAND.headOffice.address}</p>
            <div className="text-xs text-emerald-300 font-semibold">{BRAND.headOffice.hours}</div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => openBooking()}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer inline-flex items-center gap-1.5"
              >
                <span>Reserve a Cab</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="px-4 py-2.5 rounded-xl bg-[#008a00] hover:bg-[#007500] text-white font-black text-xs inline-flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 fill-white" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <Link
                to="/fleet"
                className="px-4 py-2.5 rounded-xl border border-white/20 text-white hover:bg-white/10 font-bold text-xs"
              >
                Inspect Fleet
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
