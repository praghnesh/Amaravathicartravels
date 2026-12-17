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
  <section className="bg-[#001B8E] text-white py-10 sm:py-14 border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 pr-14 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 border border-white/25 text-white text-xs font-bold uppercase tracking-wider">
          {icon}
          <span>{badge}</span>
        </div>
        <h1 className="font-condensed text-3xl sm:text-5xl font-extrabold uppercase tracking-tight">{title}</h1>
        <p className="text-white/90 text-sm sm:text-base leading-relaxed">{subtitle}</p>
      </div>
      <div className="flex flex-wrap gap-2.5 shrink-0">
        <a
          href={`tel:${BRAND.phoneRaw}`}
          className="px-5 py-2.5 bg-white hover:bg-slate-100 text-[#001B8E] font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow"
        >
          <Phone className="w-4 h-4" />
          <span>{BRAND.phoneDigitsZero}</span>
        </a>
        <a
          href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a cab.`)}
          target="_blank"
          rel="noreferrer"
          className="px-5 py-2.5 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>WhatsApp Us</span>
        </a>
      </div>
    </div>
  </section>
);
