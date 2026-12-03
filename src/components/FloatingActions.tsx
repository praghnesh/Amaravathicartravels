import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';

export const FloatingActions: React.FC = () => {
  return (
    <>
      {/* Floating WhatsApp Quick Book Button */}
      <a
        href={buildWhatsAppUrl('Hello Amaravathi Car Travels! I want to book a cab.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Book on WhatsApp"
        className="fixed bottom-20 right-3 sm:bottom-22 sm:right-6 z-40 w-12 h-12 sm:w-auto sm:px-5 sm:py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-sm font-bold">WhatsApp Book</span>
      </a>

      {/* Prominent Green Call Bar / Button */}
      <a
        href={`tel:${BRAND.phoneRaw}`}
        aria-label="Call 09393591444"
        className="fixed bottom-2.5 left-2.5 right-2.5 sm:left-auto sm:bottom-5 sm:right-6 z-40 h-14 sm:min-w-[260px] sm:px-7 rounded-xl bg-[#008a00] hover:bg-[#007500] active:bg-[#006600] text-white shadow-2xl shadow-black/25 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02]"
      >
        <Phone className="w-6 h-6 fill-white text-white shrink-0" />
        <span className="text-xl sm:text-lg font-extrabold tracking-wide">
          09393591444
        </span>
      </a>
    </>
  );
};

