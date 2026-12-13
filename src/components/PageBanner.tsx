import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';

interface PageBannerProps {
  badge: string;
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
}

export const PageBanner: React.FC<PageBannerProps> = ({ badge, title, subtitle, icon }) => (
  <section className="bg-[#090d16] text-white py-12 sm:py-16 border-b border-amber-500/20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
          {icon}
          <span>{badge}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight">{title}</h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{subtitle}</p>
      </div>
      <div className="flex flex-wrap gap-2.5 shrink-0">
        <a
          href={`tel:${BRAND.phoneRaw}`}
          className="px-4 py-2.5 rounded-xl bg-[#008a00] hover:bg-[#007500] text-white font-black text-xs sm:text-sm inline-flex items-center gap-2 shadow"
        >
          <Phone className="w-4 h-4 fill-white" />
          <span>{BRAND.phoneDigitsZero}</span>
        </a>
        <a
          href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a cab.`)}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  </section>
);
