import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { LocationInput } from '../components/LocationInput';
import { usePageSeo } from '../hooks/usePageSeo';

export const ContactPage: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [routeService, setRouteService] = useState('Vijayawada to Hyderabad');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  usePageSeo({
    title: 'Contact Us — Benz Circle, Vijayawada 24/7 Cab Dispatch | Amaravathi Car Travels',
    description:
      'Contact Amaravathi Car Travels at Benz Circle, MG Road, Vijayawada 520010 or call +91 93935 91444 anytime 24/7 for local rentals, outstation cabs, airport drops & luxury bus bookings.',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length < 10) return;

    const msg = [
      `Hello ${BRAND.name}, cab enquiry:`,
      `• Mobile Number: ${phone}`,
      `• Route / Service: ${routeService || 'Cab Booking'}`,
      message ? `• Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <div>
      {/* Top Royal Blue Page Banner */}
      <section className="bg-[#001B8E] text-white py-12 sm:py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 pr-14 sm:px-6 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-blue-200">
            <span className="w-5 h-0.5 bg-white" />
            <span>Get in Touch</span>
          </div>
          <h1 className="font-condensed text-3xl sm:text-5xl font-extrabold uppercase">
            Contact {BRAND.name}
          </h1>
          <div className="text-xs text-white/80 flex gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Contact</span>
          </div>
        </div>
      </section>

      {/* Main Split Section */}
      <section className="py-14 sm:py-18 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 pr-14 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#001B8E]">
                <span className="w-5 h-0.5 bg-[#001B8E]" />
                <span>Get in Touch</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-neutral-950">
                Book a cab in Vijayawada
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-lg">
                Contact {BRAND.name} for local car rental in Vijayawada (4, 6, 8, 10 &amp; 12 hrs), Gannavaram &amp; Shamshabad Airport taxi service, outstation cabs from Vijayawada &amp; Guntur, Force Urbania &amp; Luxury Bus rentals. Share your route, date and preferred vehicle so our team can confirm cleanly.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="flex items-center gap-4 group"
              >
                <span className="w-11 h-11 rounded-full bg-blue-50 border border-blue-100 text-[#001B8E] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs font-bold text-neutral-900">Call us</div>
                  <div className="text-sm font-extrabold text-[#001B8E] group-hover:underline">
                    {BRAND.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to request a quote.`)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 group"
              >
                <span className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-100 text-[#22A84A] flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs font-bold text-neutral-900">WhatsApp</div>
                  <div className="text-sm font-extrabold text-[#22A84A] group-hover:underline">
                    Chat with us ({BRAND.phoneDisplay})
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-4 group"
              >
                <span className="w-11 h-11 rounded-full bg-blue-50 border border-blue-100 text-[#001B8E] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs font-bold text-neutral-900">Email</div>
                  <div className="text-sm font-semibold text-slate-600 group-hover:text-[#001B8E]">
                    {BRAND.email}
                  </div>
                </div>
              </a>

              <a
                href="https://maps.google.com/?q=Benz+Circle+Vijayawada+520010"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 group"
              >
                <span className="w-11 h-11 rounded-full bg-blue-50 border border-blue-100 text-[#001B8E] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs font-bold text-neutral-900 inline-flex items-center gap-1">
                    <span>Address</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </div>
                  <div className="text-sm text-slate-600">{BRAND.headOffice.address}</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column — Elevated Send an Enquiry Card (Mobile Number + Route + Message only) */}
          <div className="lg:col-span-6 bg-white rounded-sm p-6 sm:p-8 shadow-md border border-slate-200 space-y-5">
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#001B8E]">Send an enquiry</h3>
              <p className="text-xs text-slate-500 mt-1">We&rsquo;ll get back to you within minutes.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setSent(false);
                    setPhone(e.target.value);
                  }}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full rounded-xs border border-slate-300 bg-white focus:border-[#001B8E] focus:outline-none px-4 py-3 text-sm font-semibold text-neutral-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Route / Service
                </label>
                <LocationInput
                  value={routeService}
                  onChange={(val) => {
                    setSent(false);
                    setRouteService(val);
                  }}
                  placeholder="Vijayawada to Hyderabad, Guntur to Hyd, 8h Local..."
                  className="w-full rounded-xs border border-slate-300 bg-white focus:border-[#001B8E] focus:outline-none px-4 py-3 text-sm font-semibold text-neutral-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your trip (pickup date, car or bus preference)..."
                  className="w-full rounded-xs border border-slate-300 bg-white focus:border-[#001B8E] focus:outline-none px-4 py-3 text-sm font-medium text-neutral-900"
                />
              </div>

              {sent && (
                <div className="rounded-xs bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    WhatsApp enquiry opened! Our Benz Circle desk ({BRAND.phoneDisplay}) will reply within minutes.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-[#001B8E] hover:bg-[#001366] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Send enquiry</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
