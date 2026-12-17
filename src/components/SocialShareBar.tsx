import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { WhatsAppIcon } from './WhatsAppIcon';

interface SocialShareBarProps {
  align?: 'center' | 'left';
  whatsappMessage?: string;
}

export const SocialShareBar: React.FC<SocialShareBarProps> = ({
  align = 'center',
  whatsappMessage = `Hello ${BRAND.name}, please share cab & bus rental details.`,
}) => {
  const shareText = encodeURIComponent(
    `${BRAND.name} — Cars, Force Urbania, Mini Bus & 40-Seater Coach Rentals in Vijayawada (${BRAND.phoneDisplay})`
  );

  return (
    <div className={`flex ${align === 'center' ? 'justify-center' : 'justify-start'} pt-1`}>
      <div className="inline-grid grid-cols-4 overflow-hidden shadow-xs">
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(BRAND.website)}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Share on Facebook"
          className="w-16 h-11 bg-[#4E71A8] hover:opacity-90 text-white font-bold text-base flex items-center justify-center transition-opacity"
        >
          f
        </a>
        <a
          href={`https://twitter.com/intent/tweet?text=${shareText}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Share on X"
          className="w-16 h-11 bg-black hover:opacity-90 text-white font-bold text-base flex items-center justify-center transition-opacity"
        >
          𝕏
        </a>
        <Link
          to="/bus-and-mini-bus#gallery"
          aria-label="Explore Bus & Mini Bus Gallery"
          className="w-16 h-11 bg-[#CA212A] hover:opacity-90 text-white font-serif italic font-bold text-base flex items-center justify-center transition-opacity"
        >
          P
        </Link>
        <a
          href={buildWhatsAppUrl(whatsappMessage)}
          target="_blank"
          rel="noreferrer"
          aria-label="Share or message on WhatsApp"
          className="w-16 h-11 bg-[#59C156] hover:opacity-90 text-white flex items-center justify-center transition-opacity"
        >
          <WhatsAppIcon className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
};
