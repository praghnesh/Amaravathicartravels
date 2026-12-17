import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { MEDIA } from '../assets/media';
import { SocialShareBar } from '../components/SocialShareBar';
import { LatestPagesStrip } from '../components/LatestPagesStrip';
import { LocationInput } from '../components/LocationInput';
import { usePageSeo } from '../hooks/usePageSeo';

export const ContactPage: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [routeService, setRouteService] = useState('Vijayawada to Hyderabad');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  usePageSeo({
    title: 'Contact Us — Benz Circle, Vijayawada 24/7 Dispatch | Amaravathi Car Travels',
    description:
      'Contact Amaravathi Car Travels at Benz Circle, MG Road, Vijayawada 520010 or call +91 93935 91444 anytime 24/7 for cars, Force Urbania, Tempo Traveller, Mini Bus & Luxury Bus bookings.',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length < 10) return;

    const msg = [
      `Hello ${BRAND.name}, cab / bus enquiry:`,
      `• Mobile Number: ${phone}`,
      `• Route / Service: ${routeService || 'Vehicle Booking'}`,
      message ? `• Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const whyContactBullets = [
    'Quick and easy Phone & WhatsApp booking process',
    'Transparent pricing with no hidden AC or driver charges',
    'Friendly direct owner coordination from Benz Circle, Vijayawada',
    'Clean, comfortable AC Sedans, SUVs, Force Urbanias & Coaches',
    'Experienced, police-verified chauffeurs on local and highway routes',
  ];

  return (
    <div className="bg-white text-neutral-900">
      {/* 1. Editorial Contact Layout Matching Screenshots 9-12 */}
      <section className="max-w-4xl mx-auto px-4 pr-14 sm:px-6 pt-8 pb-8 space-y-6">
        <h1 className="font-condensed text-4xl sm:text-5xl font-extrabold text-neutral-950 uppercase tracking-tight">
          CONTACT US
        </h1>

        <div className="border border-slate-200 overflow-hidden bg-slate-950 max-w-3xl">
          <img
            src={MEDIA.aboutAllBuses}
            alt={`Contact ${BRAND.name} Vijayawada`}
            className="w-full h-auto object-contain"
          />
        </div>

        <SocialShareBar
          whatsappMessage={`Hello ${BRAND.name}, I would like to request a quote or check cab / bus availability.`}
        />

        <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
          <p>
            At <strong>{BRAND.name}</strong>, customer satisfaction is our top priority. Whether
            you&rsquo;re planning a family holiday, corporate trip, airport pickup, wedding guest
            shuttle, or group pilgrimage tour, our team is ready to assist you at every step.
          </p>
          <p>
            Reach out to us today to reserve your AC Sedan, Innova Crysta, Force Urbania, Tempo
            Traveller, AC Mini Bus, or 40-Seater Luxury Bus and travel smoothly across Vijayawada,
            Guntur, Hyderabad, and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-2">
          {/* Left Editorial Contact Details — Screenshots 10-12 */}
          <div className="lg:col-span-6 space-y-6">
            <div className="border-t border-slate-200 pt-5 space-y-2">
              <h2 className="font-display text-2xl font-bold text-neutral-950">Our Office</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {BRAND.name}, {BRAND.headOffice.address}
              </p>
              <a
                href="https://maps.google.com/?q=Benz+Circle+Vijayawada+520010"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#001B8E] hover:underline"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="border-t border-slate-200 pt-5 space-y-2">
              <h2 className="font-display text-2xl font-bold text-neutral-950">
                Call or WhatsApp Us
              </h2>
              <p className="text-sm sm:text-base text-slate-700">
                For instant bookings, quotes, or trip planning assistance:
              </p>
              <div className="text-base sm:text-lg font-extrabold text-[#C61D1D] flex flex-wrap gap-2 items-center">
                <span>Phone / WhatsApp:</span>
                <a href={`tel:${BRAND.phoneRaw}`} className="hover:underline">
                  {BRAND.phoneDigitsZero}
                </a>
                <span className="text-slate-400">•</span>
                <a
                  href={buildWhatsAppUrl(`Hello ${BRAND.name}, please share availability and tariff.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  {BRAND.phoneDisplay}
                </a>
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                Our team is available <strong>24/7</strong> to assist with enquiries, vehicle
                availability, and live route coordination.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-5 space-y-2">
              <h2 className="font-display text-2xl font-bold text-neutral-950">Email Us</h2>
              <p className="text-sm sm:text-base text-slate-700">
                Have a question or need a customised quotation? Email:{' '}
                <a
                  href={`mailto:${BRAND.email}`}
                  className="font-bold text-[#C61D1D] hover:underline break-all"
                >
                  {BRAND.email}
                </a>
              </p>
            </div>

            <div className="border-t border-slate-200 pt-5 space-y-2">
              <h2 className="font-display text-2xl font-bold text-neutral-950">Working Hours</h2>
              <p className="text-sm sm:text-base text-slate-700">
                <strong className="text-neutral-950">Monday to Sunday:</strong> 24 Hours Open
              </p>
              <p className="text-xs sm:text-sm text-slate-600">
                (We also provide round-the-clock customer assistance for all ongoing highway and airport trips.)
              </p>
            </div>

            <div className="border-t border-slate-200 pt-5 space-y-3">
              <h2 className="font-display text-2xl font-bold text-neutral-950">
                Why Contact {BRAND.name}?
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-700">
                {whyContactBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-200 pt-5 space-y-2">
              <h2 className="font-display text-2xl font-bold text-neutral-950">
                Let&rsquo;s Plan Your Journey Today!
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Whether it&rsquo;s a local Vijayawada drop or a multi-day South India group tour,{' '}
                <strong>{BRAND.name}</strong> ensures every ride is safe, comfortable, and punctual.
              </p>
              <p className="text-sm font-bold text-[#001B8E]">
                {BRAND.name} — {BRAND.tagline} on Every Ride.
              </p>
            </div>
          </div>

          {/* Right Instant WhatsApp Booking Form — Mobile Number Only */}
          <div className="lg:col-span-6 bg-[#F8FAFC] p-6 sm:p-8 shadow-sm border border-slate-200 space-y-5 lg:sticky lg:top-28">
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#001B8E]">
                Quick Enquiry via WhatsApp
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                We respond within minutes on {BRAND.phoneDisplay}.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Phone Number *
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
                  placeholder="Vijayawada to Hyderabad, Guntur to Hyd, 8h Local, Mini Bus..."
                  className="w-full rounded-xs border border-slate-300 bg-white focus:border-[#001B8E] focus:outline-none px-4 py-3 text-sm font-semibold text-neutral-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Message / Travel Date
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your trip (pickup date, car, Urbania or bus preference)..."
                  className="w-full rounded-xs border border-slate-300 bg-white focus:border-[#001B8E] focus:outline-none px-4 py-3 text-sm font-medium text-neutral-900"
                />
              </div>

              {sent && (
                <div className="rounded-xs bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    WhatsApp enquiry opened! Our Benz Circle desk ({BRAND.phoneDisplay}) will reply
                    shortly.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-[#001B8E] hover:bg-[#001366] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Send Enquiry on WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <LatestPagesStrip />
    </div>
  );
};
