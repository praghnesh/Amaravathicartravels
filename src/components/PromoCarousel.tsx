import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { MEDIA } from '../assets/media';
import { BRAND, buildWhatsAppUrl } from '../config/brand';

export const PromoCarousel: React.FC = () => {
  const banners = MEDIA.offers;
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const current = banners[idx];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((p) => (p + 1) % banners.length), 4500);
    return () => clearInterval(t);
  }, [paused, banners.length]);

  return (
    <section className="py-12 bg-slate-100 border-y border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-black uppercase tracking-wider">
            Special Offers &amp; Highway Corridors
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
            Exclusive Route Offers &amp; Luxury Coaches
          </h2>
        </div>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative"
        >
          <div className="relative h-[230px] sm:h-[420px] rounded-3xl overflow-hidden bg-slate-950 border-2 border-amber-400/50 shadow-2xl flex items-center justify-center">
            <img
              key={current.id}
              src={current.image}
              alt={current.title}
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src !== current.fallbackUrl) target.src = current.fallbackUrl;
              }}
              className="w-full h-full object-contain bg-slate-950"
            />
            <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/90 text-amber-300 border border-amber-400/40 text-xs font-black uppercase">
              {current.badge}
            </span>
            <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-950/90 text-white text-xs font-bold">
              {idx + 1} / {banners.length}
            </span>
            <button
              type="button"
              onClick={() => setIdx((p) => (p - 1 + banners.length) % banners.length)}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/80 hover:bg-amber-500 text-white hover:text-slate-950 flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setIdx((p) => (p + 1) % banners.length)}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/80 hover:bg-amber-500 text-white hover:text-slate-950 flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-4 bg-white rounded-2xl p-4 border border-slate-200 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <div>
              <div className="font-display font-black text-slate-900 text-sm sm:text-base">
                {current.title}
              </div>
              <div className="text-xs text-slate-500">{current.subtitle}</div>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="px-3.5 py-2 rounded-xl bg-slate-900 text-amber-300 font-bold text-xs inline-flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" /> {BRAND.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl(`Hi ${BRAND.name}, interested in: ${current.title}`)}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </a>
              <Link
                to={current.link}
                className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-black text-xs inline-flex items-center gap-1"
              >
                Book <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {banners.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setIdx(i)}
                className={`w-[22%] sm:w-20 aspect-[16/10] rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                  i === idx ? 'border-amber-500 scale-105' : 'border-slate-300 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={b.image} alt={b.title} className="w-full h-full object-contain bg-slate-950" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
