import React from 'react';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BRAND, buildWhatsAppUrl } from '../config/brand';

export const FloatingActions: React.FC = () => {
  return (
    <>
      {/* WhatsApp Circular Button — Clean AR Car Travels style */}
      <div className="fixed bottom-16 sm:bottom-16 right-4 z-40">
        <a
          href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a cab / request a fare.`)}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1EB956] text-white flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
        >
          <WhatsAppIcon className="w-7 h-7" />
        </a>
      </div>

      {/* Prominent Green Direct Call Button (09393591444) */}
      <div className="fixed bottom-0 inset-x-0 sm:inset-x-auto sm:bottom-4 sm:right-4 z-40 p-2 sm:p-0 bg-white/95 sm:bg-transparent border-t sm:border-t-0 border-slate-200">
        <a
          href={`tel:${BRAND.phoneRaw}`}
          aria-label={`Call ${BRAND.phoneDisplay}`}
          className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full bg-[#008a00] hover:bg-[#007500] text-white font-extrabold text-sm shadow-lg"
        >
          <Phone className="w-4 h-4 fill-white" />
          <span>{BRAND.phoneDigitsZero}</span>
        </a>
      </div>
    </>
  );
};
