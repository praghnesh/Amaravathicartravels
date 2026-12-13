import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { PageBanner } from '../components/PageBanner';
import { LocationInput } from '../components/LocationInput';
import { usePageSeo } from '../hooks/usePageSeo';

export const ContactPage: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [pickup, setPickup] = useState('Vijayawada (Benz Circle)');
  const [destination, setDestination] = useState('');
  const [notes, setNotes] = useState('');
  const [sent, setSent] = useState(false);

  usePageSeo({
    title: 'Contact Us — Benz Circle, Vijayawada 24/7 Cab Dispatch | Amaravathi Car Travels',
    description:
      'Visit Amaravathi Car Travels at Benz Circle, MG Road, Vijayawada 520010 or call +91 93935 91444 anytime 24/7 for local taxis, outstation cabs, airport drops & bus rentals.',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length < 10) return;

    const msg = [
      `Hello ${BRAND.name}, please call me back for a trip:`,
      `• Mobile Number: ${phone}`,
      `• Pickup City / Area: ${pickup || 'Vijayawada'}`,
      destination ? `• Destination: ${destination}` : null,
      notes ? `• Notes / Date: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <div>
      <PageBanner
        badge="24/7 Benz Circle Operations"
        title="Contact & Direct Dispatch Desk"
        subtitle="Call +91 93935 91444 or send your trip details on WhatsApp for instant cab, Innova Crysta, or Luxury Bus quotes."
        icon={<Phone className="w-3.5 h-3.5" />}
      />

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
              <h2 className="font-display text-xl font-black text-slate-900">
                {BRAND.headOffice.title}
              </h2>

              <div className="space-y-3 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{BRAND.headOffice.address}</span>
                </div>

                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="flex items-center gap-3 font-black text-slate-900 hover:text-[#008a00]"
                >
                  <Phone className="w-5 h-5 text-[#008a00] shrink-0" />
                  <span>{BRAND.phoneDisplay} (24/7 Booking Desk)</span>
                </a>

                <a
                  href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to request a quote.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 font-bold text-emerald-700 hover:underline"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>WhatsApp: {BRAND.phoneDisplay}</span>
                </a>

                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-3 text-slate-700 hover:text-slate-950"
                >
                  <Mail className="w-5 h-5 text-amber-600 shrink-0" />
                  <span>{BRAND.email}</span>
                </a>

                <div className="flex items-center gap-3 text-emerald-700 font-semibold">
                  <Clock className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>{BRAND.headOffice.hours}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="px-4 py-2.5 rounded-xl bg-[#008a00] hover:bg-[#007500] text-white font-black text-xs inline-flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 fill-white" />
                  <span>Call {BRAND.phoneDigitsZero}</span>
                </a>
                <a
                  href="https://maps.google.com/?q=Benz+Circle+Vijayawada+520010"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold text-xs inline-flex items-center gap-1.5"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
              <h3 className="font-display text-base font-black text-slate-900">
                Primary Dispatch Hubs
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {BRAND.localZones.map((zone) => (
                  <span
                    key={zone}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold"
                  >
                    {zone}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Instant Callback & WhatsApp Dispatch Form (No Full Name Field) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs">
            <div className="space-y-2 mb-6">
              <h2 className="font-display text-2xl font-black text-slate-900">
                Request Instant Callback / Fare Quote
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Enter your 10-digit mobile number and route — sends straight to {BRAND.phoneDisplay} on WhatsApp with zero lengthy registration forms.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                  Mobile Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-emerald-600 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setSent(false);
                      setPhone(e.target.value);
                    }}
                    placeholder="Enter 10-digit Mobile Number"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-3 text-sm font-bold focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    Pickup City / Area
                  </label>
                  <LocationInput
                    value={pickup}
                    onChange={(val) => {
                      setSent(false);
                      setPickup(val);
                    }}
                    placeholder="Vijayawada, Benz Circle, Guntur..."
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    Destination / Package
                  </label>
                  <LocationInput
                    value={destination}
                    onChange={(val) => {
                      setSent(false);
                      setDestination(val);
                    }}
                    placeholder="Hyderabad, Tirupati, 8h Local..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                  Travel Date, Vehicle Preference or Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g. Tomorrow 6:00 AM, Innova Crysta for 4 passengers..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm font-medium focus:outline-none focus:border-amber-500"
                />
              </div>

              {sent && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    WhatsApp message opened! Our Benz Circle coordinator will reply within 2 minutes. You can also call {BRAND.phoneDisplay} directly.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm inline-flex items-center justify-center gap-2 shadow cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Enquiry on WhatsApp ({BRAND.phoneDisplay})</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
