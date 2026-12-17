import React from 'react';
import { Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingActions: React.FC = () => {
  return (
    <>
      {/* Sticky Right-Edge Vertical Phone & WhatsApp Action Tiles — Matches Screenshots 1-12 */}
      <div className="fixed right-0 top-[34%] z-40 flex flex-col shadow-lg">
        <a
          href={`tel:${BRAND.phoneRaw}`}
          aria-label={`Call ${BRAND.phoneDisplay}`}
          className="w-11 h-11 bg-[#001B8E] hover:bg-[#001366] text-white flex items-center justify-center transition-colors border-b border-white/15"
        >
          <Phone className="w-5 h-5 fill-white" />
        </a>
        <a
          href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a vehicle / cab.`)}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp Enquiry"
          className="w-11 h-11 bg-[#22A84A] hover:bg-[#1c923f] text-white flex items-center justify-center transition-colors"
        >
          <WhatsAppIcon className="w-5 h-5" />
        </a>
      </div>

      {/* Bottom-Right Floating Green Circular WhatsApp Button */}
      <div className="fixed bottom-4 right-3 sm:right-5 z-40">
        <a
          href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a cab / bus.`)}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1EB956] text-white flex items-center justify-center shadow-xl border-2 border-white hover:scale-105 transition-transform"
        >
          <WhatsAppIcon className="w-7 h-7" />
        </a>
      </div>
    </>
  );
};
