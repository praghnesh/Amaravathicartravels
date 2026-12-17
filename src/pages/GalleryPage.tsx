import React, { useState } from 'react';
import { Phone, X, ZoomIn } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { MEDIA } from '../assets/media';
import { SocialShareBar } from '../components/SocialShareBar';
import { LatestPagesStrip } from '../components/LatestPagesStrip';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { usePageSeo } from '../hooks/usePageSeo';

interface GalleryPhoto {
  src: string;
  title: string;
  category: 'All' | 'Cars & SUVs' | 'Force Urbania & Tempo' | 'Mini Bus & 40-Seater';
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  { src: MEDIA.fleetMinibus, title: 'SML Executive AC Mini Bus (20–26 Seater)', category: 'Mini Bus & 40-Seater' },
  { src: MEDIA.bus40Exterior, title: '40-Seater AC Luxury Pushback Tourist Bus', category: 'Mini Bus & 40-Seater' },
  { src: MEDIA.bus40SleeperWhite, title: 'Amaravathi Pearl White Luxury Sleeper Bus', category: 'Mini Bus & 40-Seater' },
  { src: MEDIA.bus40SleeperGold, title: 'Amaravathi Black & Gold AC Sleeper Bus', category: 'Mini Bus & 40-Seater' },
  { src: MEDIA.minibusInterior, title: 'Mini Bus 2x2 Red-Carpet Pushback Cabin', category: 'Mini Bus & 40-Seater' },
  { src: MEDIA.bus40Interior, title: '40-Seater Wide Pushback Seating Cabin', category: 'Mini Bus & 40-Seater' },
  { src: MEDIA.bus40MercedesInterior, title: 'VIP Ambient Lighting & Plush Recliner Interior', category: 'Mini Bus & 40-Seater' },
  { src: MEDIA.urbaniaFront, title: 'Force Urbania 16-Seater VIP Luxury Coach', category: 'Force Urbania & Tempo' },
  { src: MEDIA.fleetUrbania, title: 'Force Urbania 12–16 Seater Exterior', category: 'Force Urbania & Tempo' },
  { src: MEDIA.urbaniaSeats, title: 'Force Urbania Individual Recliner Seats', category: 'Force Urbania & Tempo' },
  { src: MEDIA.urbaniaCabin, title: 'Force Urbania Wide Aisle & Overhead AC', category: 'Force Urbania & Tempo' },
  { src: MEDIA.urbaniaCockpit, title: 'Force Urbania Cockpit & Safety Station', category: 'Force Urbania & Tempo' },
  { src: MEDIA.fleetTraveller, title: 'AC Tempo Traveller (12–17 Seater)', category: 'Force Urbania & Tempo' },
  { src: MEDIA.aboutTempo16, title: '16-Seater Group Tour Tempo Traveller', category: 'Force Urbania & Tempo' },
  { src: MEDIA.fleetCrysta, title: 'Toyota Innova Crysta (7+1 Luxury SUV)', category: 'Cars & SUVs' },
  { src: MEDIA.fleetInnova, title: 'Toyota Innova (7+1 Highway SUV)', category: 'Cars & SUVs' },
  { src: MEDIA.fleetMpv, title: 'Maruti Suzuki Ertiga (7-Seater Family SUV)', category: 'Cars & SUVs' },
  { src: MEDIA.fleetSedan, title: 'Swift Dzire AC Sedan (4+1 Seater)', category: 'Cars & SUVs' },
  { src: MEDIA.fleetEtios, title: 'Toyota Etios AC Sedan (Airport & Outstation)', category: 'Cars & SUVs' },
  { src: MEDIA.fleetBus40, title: '40-Seater Touring Coach Side Profile', category: 'Mini Bus & 40-Seater' },
];

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<GalleryPhoto['category']>('All');
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);

  usePageSeo({
    title: `Our Vehicles Image Gallery | ${BRAND.name}`,
    description:
      'Inspect real photos of Amaravathi Car Travels vehicles in Vijayawada: SML AC Mini Bus, 40-Seater Luxury Bus, Force Urbania, Tempo Traveller, Innova Crysta, Ertiga & AC Sedans.',
  });

  const visiblePhotos =
    filter === 'All' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === filter);

  return (
    <div className="bg-white text-neutral-900">
      <section className="max-w-4xl mx-auto px-4 pr-14 sm:px-6 pt-8 pb-8 space-y-5">
        <h1 className="font-condensed text-3xl sm:text-5xl font-extrabold text-neutral-950 uppercase tracking-tight">
          OUR VEHICLES IMAGE GALLERY
        </h1>

        {/* Featured Exterior Showcase — Matches Screenshot 4 */}
        <div className="border border-slate-200 overflow-hidden bg-slate-950">
          <img
            src={MEDIA.aboutAllBuses}
            alt={`${BRAND.name} Full Fleet Showcase in Vijayawada`}
            className="w-full h-auto object-contain"
          />
        </div>

        <SocialShareBar
          whatsappMessage={`Hello ${BRAND.name}, I saw your vehicle gallery and would like to book a vehicle.`}
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 pt-2">
          {(['All', 'Cars & SUVs', 'Force Urbania & Tempo', 'Mini Bus & 40-Seater'] as const).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 text-xs font-bold border cursor-pointer transition-colors ${
                  filter === tab
                    ? 'bg-[#001B8E] text-white border-[#001B8E]'
                    : 'bg-slate-50 text-neutral-800 border-slate-200 hover:border-[#001B8E]'
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>

        {/* 2-Column Mobile Grid Matching Screenshots 4-8 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 pt-1">
          {visiblePhotos.map((photo) => (
            <button
              key={photo.title}
              type="button"
              onClick={() => setSelected(photo)}
              className="group relative aspect-[4/3] overflow-hidden border border-slate-200 bg-slate-100 cursor-pointer text-left"
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
                <div className="text-[11px] font-bold text-white leading-tight line-clamp-2 flex items-center justify-between gap-1">
                  <span>{photo.title}</span>
                  <ZoomIn className="w-3.5 h-3.5 shrink-0" />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Direct Enquiry Banner */}
        <div className="bg-[#001B8E] text-white p-6 space-y-3 mt-4">
          <h2 className="font-condensed text-2xl sm:text-3xl font-extrabold uppercase">
            Book Any Vehicle Shown Above — Call 24/7
          </h2>
          <p className="text-xs sm:text-sm text-white/90">
            Request live vehicle photos, pushback seat layout &amp; exact rental quote directly on WhatsApp.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-5 py-2.5 bg-white text-[#001B8E] font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BRAND.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl(`Hello ${BRAND.name}, please share availability and quote for a vehicle from your gallery.`)}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 bg-[#22A84A] text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>

      <LatestPagesStrip />

      {/* Zoom Lightbox */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full bg-white overflow-hidden shadow-2xl"
          >
            <div className="bg-[#001B8E] text-white px-4 py-3 flex items-center justify-between">
              <div className="font-display text-sm sm:text-base font-bold">{selected.title}</div>
              <button
                type="button"
                aria-label="Close photo zoom"
                onClick={() => setSelected(null)}
                className="p-1 hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-950 flex items-center justify-center max-h-[75vh]">
              <img
                src={selected.src}
                alt={selected.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
