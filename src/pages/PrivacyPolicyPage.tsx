import React from 'react';
import { ShieldCheck, Phone, Mail } from 'lucide-react';
import { BRAND } from '../config/brand';
import { PageBanner } from '../components/PageBanner';
import { usePageSeo } from '../hooks/usePageSeo';

export const PrivacyPolicyPage: React.FC = () => {
  usePageSeo({
    title: 'Privacy Policy | Amaravathi Car Travels Vijayawada',
    description:
      'Privacy Policy explaining how Amaravathi Car Travels collects, uses, and protects your mobile number and trip details strictly for cab dispatch and customer billing.',
  });

  const sections = [
    {
      title: '1. Information We Collect',
      body: `When you request a cab, airport pickup, local package, or bus booking through ${BRAND.name} (${BRAND.website}), phone (+91 93935 91444), or WhatsApp, we collect only essential dispatch information: your mobile number, pickup address, destination, travel date/time, and vehicle preference.`,
    },
    {
      title: '2. How We Use Your Information',
      body: 'Your trip information is used strictly to confirm bookings, assign a verified chauffeur and GPS-tracked vehicle, share driver contact details prior to pickup, coordinate flight-tracked airport arrivals, issue GST or travel invoices, and provide 24/7 customer assistance.',
    },
    {
      title: '3. Zero Sale or Sharing With Third-Party Marketers',
      body: `${BRAND.name} operates its own coordinated fleet from ${BRAND.headOffice.address}. We never sell, rent, or trade your mobile number or travel history to third-party telemarketers or data brokers.`,
    },
    {
      title: '4. Analytics & Cookies',
      body: 'Our website may use essential technical storage (such as session booking form convenience) and standard Google Ads / conversion measurement tags to understand enquiry volumes without storing sensitive personal payment credentials.',
    },
    {
      title: '5. Data Retention & Deletion Requests',
      body: `Trip records and corporate GST invoices are retained only as required for accounting and customer support. You may request correction or deletion of your contact records anytime by calling ${BRAND.phoneDisplay} or emailing ${BRAND.email}.`,
    },
  ];

  return (
    <div>
      <PageBanner
        badge="Customer Privacy & Trust"
        title="Privacy Policy"
        subtitle={`How ${BRAND.name} protects your phone number, pickup locations, and trip privacy.`}
        icon={<ShieldCheck className="w-3.5 h-3.5" />}
      />

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-5">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Effective Date: January 2026 • {BRAND.name} ({BRAND.headOffice.address})
            </div>

            {sections.map((sec) => (
              <div key={sec.title} className="space-y-1.5 border-b border-slate-100 pb-5 last:border-b-0 last:pb-0">
                <h2 className="font-display text-lg font-extrabold text-[#0E223D]">{sec.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{sec.body}</p>
              </div>
            ))}

            <div className="bg-[#0F2137] text-white rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-[#F06418] uppercase">Privacy &amp; Support Desk</div>
                <div className="text-sm font-semibold text-slate-200 mt-0.5">{BRAND.headOffice.address}</div>
              </div>
              <div className="flex flex-wrap gap-3 text-xs font-bold">
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="px-4 py-2 rounded-full bg-[#008a00] text-white inline-flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="px-4 py-2 rounded-full bg-white/10 text-white inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{BRAND.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
