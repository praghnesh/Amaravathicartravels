import React from 'react';
import { Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { WhatsAppBubbleLogo, WhatsAppIcon } from './WhatsAppIcon';

export const FloatingActions: React.FC = () => {
  return (
    <>
      {/* Sticky Right-Edge Vertical Phone & WhatsApp Action Tiles */}
      <div className="fixed right-0 top-[40%] z-40 flex flex-col shadow-md">
        <a
          href={`tel:${BRAND.phoneRaw}`}
          aria-label={`Call ${BRAND.phoneDisplay}`}
          className="w-9 h-9 sm:w-10 sm:h-10 bg-[#001B8E] hover:bg-[#001366] text-white flex items-center justify-center transition-colors border-b border-white/15"
        >
          <Phone className="w-4 h-4 fill-white" />
        </a>
        <a
          href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a vehicle / cab.`)}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp Enquiry"
          className="w-9 h-9 sm:w-10 sm:h-10 bg-[#22A84A] hover:bg-[#1c923f] text-white flex items-center justify-center transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4" />
        </a>
      </div>

      {/* Bottom-Right Floating WhatsApp Button with Unread Badge */}
      <div className="fixed bottom-[58px] sm:bottom-[74px] right-3 sm:right-5 z-40">
        <a
          href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a cab / bus.`)}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="relative inline-flex items-center justify-center hover:scale-105 transition-transform drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
        >
          <WhatsAppBubbleLogo className="w-13 h-13 sm:w-14 sm:h-14" />
          <span
            aria-hidden="true"
            className="absolute top-0 right-0 w-5 h-5 rounded-full bg-[#EA3323] text-white text-[11px] font-extrabold leading-none flex items-center justify-center shadow-sm"
          >
            1
          </span>
        </a>
      </div>

      {/* Sticky Bottom Green Direct Call Button (09393591444) */}
      <a
        href={`tel:${BRAND.phoneRaw}`}
        aria-label={`Call ${BRAND.phoneDigitsZero}`}
        className="fixed bottom-0 inset-x-0 sm:inset-x-auto sm:bottom-4 sm:right-5 z-40 h-12 sm:min-w-[240px] sm:px-7 bg-[#008A00] hover:bg-[#007500] active:bg-[#006600] text-white font-bold text-[17px] tracking-wide flex items-center justify-center gap-2.5 shadow-[0_-2px_12px_rgba(0,0,0,0.18)] sm:shadow-xl sm:rounded-xs transition-colors"
      >
        <Phone className="w-5 h-5 fill-white text-white shrink-0" />
        <span>{BRAND.phoneDigitsZero}</span>
      </a>
    </>
  );
};
