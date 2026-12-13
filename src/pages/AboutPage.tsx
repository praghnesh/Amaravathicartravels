import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Navigation,
  IndianRupee,
  Clock,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { BRAND } from '../config/brand';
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
      {/* Dark Navy Page Banner */}
      <section className="bg-[#0F2137] text-white py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F06418]">
            <span className="w-5 h-0.5 bg-[#F06418]" />
            <span>About {BRAND.name}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold max-w-2xl leading-tight">
            {BRAND.tagline} Across Vijayawada, Guntur &amp; Hyderabad
          </h1>
          <div className="text-xs text-slate-300 flex gap-2 pt-1">
            <Link to="/" className="hover:text-[#F06418]">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">About Us</span>
          </div>
        </div>
      </section>

      {/* Orange Stats Bar */}
      <section className="bg-[#F06418] text-white py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { value: BRAND.verifiedVehicles, label: 'Cars & Buses' },
            { value: BRAND.happyTravelers, label: 'Happy Passengers' },
            { value: '4.9', label: 'Average Rating' },
            { value: BRAND.yearsExperience, label: 'Years in Business' },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-display text-3xl sm:text-4xl font-extrabold">{stat.value}</div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-white/90">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Four Core Pillars */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#F06418]">
              <span className="w-5 h-0.5 bg-[#F06418]" />
              <span>Our Values</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E223D]">
              Our 4 Operating Pillars
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Designed for families, corporate guests, NRIs landing at Hyderabad &amp; Gannavaram airports, and pilgrimage groups.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-2.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#F06418]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-extrabold text-[#0E223D]">{pillar.title}</h3>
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
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0E223D]">
              How Every Dispatch Is Verified Before Pickup
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Unlike anonymous marketplace aggregators, our operations desk directly inspects vehicles and coordinates every pickup from our Benz Circle headquarters. Whether it is a 4:00 AM Gannavaram Airport drop or a multi-day Tirupati yatra in an Innova Crysta or Force Urbania, you always know who is driving you.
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

          <div className="lg:col-span-5 bg-[#0F2137] text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
            <div className="inline-flex items-center gap-1.5 text-[#F06418] text-xs font-extrabold uppercase">
              <MapPin className="w-4 h-4" />
              <span>Head Office Dispatch</span>
            </div>
            <h3 className="font-display text-xl font-extrabold">{BRAND.headOffice.title}</h3>
            <p className="text-sm text-slate-300">{BRAND.headOffice.address}</p>
            <div className="text-xs text-emerald-300 font-semibold">{BRAND.headOffice.hours}</div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => openBooking()}
                className="px-5 py-2.5 rounded-full bg-[#F06418] hover:bg-[#DC530A] text-white font-bold text-xs cursor-pointer inline-flex items-center gap-1.5"
              >
                <span>Reserve a Cab</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="px-4 py-2.5 rounded-full bg-[#008a00] hover:bg-[#007500] text-white font-bold text-xs inline-flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 fill-white" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <Link
                to="/fleet"
                className="px-4 py-2.5 rounded-full border border-white/25 text-white hover:bg-white/10 font-bold text-xs"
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
