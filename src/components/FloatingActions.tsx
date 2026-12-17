import React from 'react';
import { Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { WhatsAppIcon } from './WhatsAppIcon';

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

      {/* Bottom-Right Floating Green Circular WhatsApp Button */}
      <div className="fixed bottom-4 right-3 sm:right-5 z-40">
        <a
          href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a cab / bus.`)}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EB956] text-white flex items-center justify-center shadow-xl border-2 border-white hover:scale-105 transition-transform"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </a>
      </div>
    </>
  );
};
