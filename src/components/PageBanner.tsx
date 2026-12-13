import React from 'react';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BRAND, buildWhatsAppUrl } from '../config/brand';

interface PageBannerProps {
  badge: string;
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
}

export const PageBanner: React.FC<PageBannerProps> = ({ badge, title, subtitle, icon }) => (
  <section className="bg-[#0F2137] text-white py-12 sm:py-16 border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F06418]/15 border border-[#F06418]/40 text-orange-300 text-xs font-bold uppercase tracking-wider">
          {icon}
          <span>{badge}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">{title}</h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{subtitle}</p>
      </div>
      <div className="flex flex-wrap gap-2.5 shrink-0">
        <a
          href={`tel:${BRAND.phoneRaw}`}
          className="px-5 py-2.5 rounded-full bg-[#008a00] hover:bg-[#007500] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow"
        >
          <Phone className="w-4 h-4 fill-white" />
          <span>{BRAND.phoneDigitsZero}</span>
        </a>
        <a
          href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a cab.`)}
          target="_blank"
          rel="noreferrer"
          className="px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EB956] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  </section>
);
