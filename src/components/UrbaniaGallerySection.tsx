import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Phone,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Bus,
} from 'lucide-react';
import { MEDIA } from '../assets/media';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { saveBookingDraft } from '../utils/bookingTransfer';

export interface GalleryPhotoItem {
  id: string;
  title: string;
  caption: string;
  badge: string;
  image: string;
  fallbackUrl: string;
  alt: string;
}

interface GalleryConfig {
  id: string;
  ariaLabel: string;
  badgeText: string;
  badgeIcon: React.ReactNode;
  headingPrefix: string;
  headingHighlight: string;
  description: string;
  vehicleId: string;
  ctaLabel: string;
  whatsappMsg: string;
  photos: readonly GalleryPhotoItem[];
  dark?: boolean;
}

export const UrbaniaGallerySection: React.FC = () => {
  const navigate = useNavigate();
  const [activeLightbox, setActiveLightbox] = useState<{
    photos: readonly GalleryPhotoItem[];
    index: number;
    vehicleId: string;
    ctaLabel: string;
  } | null>(null);

  useEffect(() => {
    if (!activeLightbox) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLightbox(null);
      if (e.key === 'ArrowRight') {
        setActiveLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveLightbox((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length } : null
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeLightbox]);

  const handleBookVehicle = (vehicleId: string) => {
    saveBookingDraft({
      selectedVehicleId: vehicleId,
      tripType: 'roundtrip',
      mode: 'Round Trip',
    });
    navigate('/fleet', {
      state: {
        selectedVehicleId: vehicleId,
        tripType: 'roundtrip',
        fromHomeBooking: true,
      },
    });
  };

  const galleries: GalleryConfig[] = [
    {
      id: 'urbania-gallery',
      ariaLabel: 'Force Urbania VIP Coach Real Gallery',
      badgeText: 'Real Fleet Showcase • Force Urbania (12 & 16 Seater)',
      badgeIcon: <Sparkles className="w-3.5 h-3.5 text-amber-400" />,
      headingPrefix: 'Force Urbania VIP Coach —',
      headingHighlight: 'Inside & Outside Gallery',
      description:
        'Inspect our actual brand-new Force Urbania luxury coach before you book — wide pushback recliner seats, individual jet-style AC vents, spacious aisle & plush interiors for family tours, VIP weddings & Tirupati / Hyderabad / Srisailam group trips.',
      vehicleId: 'force-urbania',
      ctaLabel: 'Book Force Urbania',
      whatsappMsg:
        'Hello Amaravathi Car Travels! I want to book the Force Urbania 12/16-Seater VIP Coach. Please share tariff & availability.',
      photos: MEDIA.urbaniaGallery,
      dark: true,
    },
    {
      id: 'bus40-gallery',
      ariaLabel: '40-Seater AC Luxury Bus Real Gallery',
      badgeText: 'Large Group Coach • 40-Seater, Sleeper & 24-Seater AC Buses',
      badgeIcon: <Bus className="w-3.5 h-3.5 text-amber-600" />,
      headingPrefix: '40-Seater AC Luxury & Sleeper Bus —',
      headingHighlight: 'Coach & Interior Gallery',
      description:
        'View our 40-seater AC luxury coach, VIP AC sleeper berths, and 24-seater mini bus with 2×2 pushback recliner seats, fresh sleeper linens, dual AC vents, LED mood lighting & heavy under-floor luggage bays for weddings, pilgrimages & outstation group yatras.',
      vehicleId: 'luxury-bus-40',
      ctaLabel: 'Book 40-Seater Bus',
      whatsappMsg:
        'Hello Amaravathi Car Travels! I want to book the 40-Seater AC Luxury Bus. Please share availability & tariff details.',
      photos: MEDIA.bus40Gallery,
      dark: false,
    },
  ];

  return (
    <>
      {galleries.map((g) => {
        const isDark = Boolean(g.dark);
        return (
          <section
            key={g.id}
            id={g.id}
            aria-label={g.ariaLabel}
            className={
              isDark
                ? 'py-12 sm:py-16 bg-gradient-to-b from-slate-950 via-[#0b1220] to-slate-950 text-white border-t border-amber-500/20'
                : 'py-12 sm:py-16 bg-white text-slate-900 border-t border-slate-200'
            }
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
              {/* Section Header */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                <div className="space-y-2.5 max-w-3xl">
                  <div
                    className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-widest border ${
                      isDark
                        ? 'bg-amber-500/15 border-amber-400/40 text-amber-300'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}
                  >
                    {g.badgeIcon}
                    <span>{g.badgeText}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-4xl font-black tracking-tight">
                    {g.headingPrefix}{' '}
                    <span
                      className={
                        isDark
                          ? 'bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 bg-clip-text text-transparent'
                          : 'text-amber-600'
                      }
                    >
                      {g.headingHighlight}
                    </span>
                  </h2>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {g.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={`tel:${BRAND.phoneRaw}`}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm border transition-all ${
                      isDark
                        ? 'bg-white/10 hover:bg-white/15 text-amber-300 border-amber-400/40'
                        : 'bg-slate-900 hover:bg-slate-800 text-amber-300 border-slate-700'
                    }`}
                  >
                    <Phone className="w-4 h-4 text-amber-400" />
                    <span>Call {BRAND.phoneDisplay}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(g.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm shadow-lg transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Quote</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleBookVehicle(g.vehicleId)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs sm:text-sm shadow-lg transition-all cursor-pointer"
                  >
                    <span>{g.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Photo Responsive Grid */}
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 ${
                  g.photos.length === 6 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                }`}
              >
                {g.photos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    onClick={() =>
                      setActiveLightbox({
                        photos: g.photos,
                        index: idx,
                        vehicleId: g.vehicleId,
                        ctaLabel: g.ctaLabel,
                      })
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveLightbox({
                          photos: g.photos,
                          index: idx,
                          vehicleId: g.vehicleId,
                          ctaLabel: g.ctaLabel,
                        });
                      }
                    }}
                    className={`group relative rounded-3xl overflow-hidden border shadow-xl transition-all cursor-pointer flex flex-col ${
                      isDark
                        ? 'bg-slate-900 border-white/10 hover:border-amber-400/60'
                        : 'bg-slate-50 border-slate-200 hover:border-amber-400 hover:shadow-2xl'
                    }`}
                  >
                    <div className="relative h-64 sm:h-72 bg-slate-950 overflow-hidden flex items-center justify-center p-2">
                      <img
                        src={photo.image}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (target.src !== window.location.origin + photo.fallbackUrl) {
                            target.src = photo.fallbackUrl;
                          }
                        }}
                        className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                      />

                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-slate-950/90 backdrop-blur-md text-amber-300 border border-amber-400/40 text-[10px] font-black uppercase tracking-wider shadow">
                        {photo.badge}
                      </span>

                      <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-slate-950/85 backdrop-blur-md text-white/90 group-hover:bg-amber-500 group-hover:text-slate-950 border border-white/20 flex items-center justify-center transition-colors shadow">
                        <ZoomIn className="w-4 h-4" />
                      </span>
                    </div>

                    <div
                      className={`p-4 flex-1 flex flex-col justify-between ${
                        isDark ? 'bg-slate-900/95' : 'bg-white'
                      }`}
                    >
                      <div>
                        <h3
                          className={`font-display text-base font-black transition-colors ${
                            isDark
                              ? 'text-white group-hover:text-amber-300'
                              : 'text-slate-900 group-hover:text-amber-700'
                          }`}
                        >
                          {photo.title}
                        </h3>
                        <p
                          className={`text-xs mt-1 leading-relaxed ${
                            isDark ? 'text-slate-400' : 'text-slate-600'
                          }`}
                        >
                          {photo.caption}
                        </p>
                      </div>
                      <div
                        className={`mt-3 pt-2.5 border-t flex items-center justify-between text-[11px] font-bold ${
                          isDark
                            ? 'border-white/10 text-amber-400'
                            : 'border-slate-100 text-amber-700'
                        }`}
                      >
                        <span
                          className={`inline-flex items-center gap-1 ${
                            isDark ? 'text-emerald-400' : 'text-emerald-700'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Tap to Zoom Photo
                        </span>
                        <span>
                          {idx + 1} / {g.photos.length}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Shared Fullscreen Lightbox Modal */}
      {activeLightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActiveLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-950 rounded-3xl border border-amber-400/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveLightbox(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-slate-900/90 hover:bg-amber-500 text-white hover:text-slate-950 border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-[62vh] sm:h-[72vh] bg-black flex items-center justify-center">
              <img
                src={activeLightbox.photos[activeLightbox.index].image}
                alt={activeLightbox.photos[activeLightbox.index].alt}
                onError={(e) => {
                  const target = e.currentTarget;
                  const fallback = activeLightbox.photos[activeLightbox.index].fallbackUrl;
                  if (target.src !== window.location.origin + fallback) {
                    target.src = fallback;
                  }
                }}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveLightbox({
                    ...activeLightbox,
                    index:
                      (activeLightbox.index - 1 + activeLightbox.photos.length) %
                      activeLightbox.photos.length,
                  })
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-950/80 hover:bg-amber-500 text-white hover:text-slate-950 border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveLightbox({
                    ...activeLightbox,
                    index: (activeLightbox.index + 1) % activeLightbox.photos.length,
                  })
                }
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-950/80 hover:bg-amber-500 text-white hover:text-slate-950 border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="p-4 sm:p-5 bg-slate-900 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-display text-base sm:text-lg font-black text-white">
                  {activeLightbox.photos[activeLightbox.index].title}
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  {activeLightbox.photos[activeLightbox.index].caption}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const vid = activeLightbox.vehicleId;
                  setActiveLightbox(null);
                  handleBookVehicle(vid);
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{activeLightbox.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
