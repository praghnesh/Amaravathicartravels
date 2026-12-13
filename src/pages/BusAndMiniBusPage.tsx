import React, { useState } from 'react';
import {
  Bus,
  Users,
  CheckCircle2,
  Phone,
  MessageCircle,
  Snowflake,
  ShieldCheck,
  Music,
  Briefcase,
  X,
  ZoomIn,
} from 'lucide-react';
import { FLEET } from '../data/fleet';
import { MEDIA } from '../assets/media';
import { BRAND, buildWhatsAppUrl, formatINR } from '../config/brand';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const BusAndMiniBusPage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; title: string; tag: string } | null>(null);

  usePageSeo({
    title: 'Bus, Mini Bus, Force Urbania & Tempo Traveller Rentals Vijayawada | Amaravathi Car Travels',
    description:
      'Rent 12 & 16-Seater Force Urbania VIP coaches, 17-Seater Tempo Travellers, 26-Seater SML AC Mini Buses & 40-Seater Luxury Seater/Sleeper Buses in Vijayawada, Guntur & Amaravati. Call +91 93935 91444.',
    keywords:
      'Tempo traveller Vijayawada, Mini bus Vijayawada, Force Urbania 16 seater rental, 40 seater luxury bus Vijayawada, Marriage bus rental Guntur, Group tour coach Amaravati',
  });

  const coaches = FLEET.filter((v) => v.category === 'traveller');
  const busBanners = [
    ...MEDIA.busPosters.map((p) => ({
      id: p.id,
      title: p.title,
      subtitle: p.caption,
      tag: p.tag,
      image: p.image,
      fallbackUrl: p.fallbackUrl,
    })),
    ...MEDIA.offers
      .filter((o) => o.link === '/bus-and-mini-bus')
      .map((o) => ({
        id: o.id,
        title: o.title,
        subtitle: o.subtitle,
        tag: o.badge,
        image: o.image,
        fallbackUrl: o.fallbackUrl,
      })),
  ];

  const coachGallery = [
    { src: MEDIA.urbaniaFront, title: 'Force Urbania 16-Seater VIP Exterior', tag: 'Force Urbania' },
    { src: MEDIA.urbaniaSeats, title: 'Force Urbania Individual Recliner Seats', tag: 'Reclining Luxury' },
    { src: MEDIA.urbaniaCabin, title: 'Force Urbania Wide Aisle & Overhead AC', tag: 'VIP Cabin' },
    { src: MEDIA.urbaniaCockpit, title: 'Force Urbania Cockpit & Chauffeur Station', tag: 'Safety Tech' },
    { src: MEDIA.fleetTraveller, title: 'Force Tempo Traveller (12–17 Seater AC)', tag: 'Tempo Traveller' },
    { src: MEDIA.fleetMinibus, title: 'SML Executive AC Mini Bus (20–26 Seater)', tag: 'Mini Bus' },
    { src: MEDIA.minibusInterior, title: 'Mini Bus 2x2 Red-Carpet Pushback Cabin', tag: '2x2 Pushback' },
    { src: MEDIA.bus40Exterior, title: '40-Seater AC Luxury Tourist Coach', tag: '40-Seater Coach' },
    { src: MEDIA.bus40Interior, title: '40-Seater Wide Pushback Seating Cabin', tag: 'Coach Interior' },
    { src: MEDIA.bus40SleeperWhite, title: 'Amaravathi Pearl White Luxury Sleeper Bus', tag: 'Sleeper Bus' },
    { src: MEDIA.bus40SleeperGold, title: 'Amaravathi Black & Gold AC Sleeper Bus', tag: 'Executive Sleeper' },
    { src: MEDIA.bus40MercedesInterior, title: 'VIP Ambient Lighting & Plush Recliner Interior', tag: 'VIP Coach' },
  ];

  const occasions = [
    { title: 'Marriage Barat & Reception Guests', desc: 'Uniformed chauffeurs & punctual venue-to-hotel shuttle loops for wedding families.' },
    { title: 'Temple & Pilgrimage Group Yatras', desc: 'Tirupati, Srisailam, Arunachalam, Shirdi & Pancharama Kshetra multi-day tours.' },
    { title: 'College Excursions & Industrial Visits', desc: 'GPS-monitored 26-seater Mini Buses & 40-seater coaches with experienced highway crew.' },
    { title: 'Corporate Offsites & VIP Delegations', desc: 'Force Urbania 16-seaters with overhead jet-style AC vents, reading lamps & USB charging.' },
  ];

  return (
    <div>
      {/* Dedicated Bus & Mini Bus Hero */}
      <section className="bg-[#090d16] text-white py-12 sm:py-16 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
              <Bus className="w-3.5 h-3.5" />
              <span>Group Coaches, Urbania, Mini Buses &amp; 40-Seater Luxury Buses</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight">
              Luxury Bus, Mini Bus &amp; Force Urbania Rentals
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Travel together in comfort across Andhra Pradesh, Telangana &amp; South India with {BRAND.name}. Owner-operated 12 &amp; 16-seater Force Urbania coaches, 17-seater Tempo Travellers, 26-seater SML Mini Buses, and 40-seater AC Luxury &amp; Sleeper Coaches.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-5 py-3 rounded-xl bg-[#008a00] hover:bg-[#007500] text-white font-black text-xs sm:text-sm inline-flex items-center gap-2 shadow"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>{BRAND.phoneDigitsZero}</span>
            </a>
            <a
              href={buildWhatsAppUrl(`Hello ${BRAND.name}, I need a quotation for a Bus / Mini Bus / Force Urbania.`)}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Quote</span>
            </a>
          </div>
        </div>
      </section>

      {/* Coach Fleet Pricing Cards */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
              Select Your Group Coach &amp; Package
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Available for 8h/80km local functions, 12h/120km city events, and multi-day outstation tours.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coaches.map((coach) => (
              <div
                key={coach.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-64 bg-slate-950 flex items-center justify-center p-3">
                    <img
                      src={coach.image}
                      alt={coach.name}
                      className="w-full h-full object-contain"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white text-slate-900 text-[11px] font-black uppercase">
                      {coach.seating}
                    </span>
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-black">
                      ₹{coach.outstationRatePerKm}/km Outstation
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="font-display text-xl font-black text-slate-900">{coach.name}</h3>
                      <p className="text-xs text-slate-600 mt-1">{coach.idealFor}</p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200">
                        <div className="text-[10px] font-bold text-slate-400 uppercase">8h / 80km</div>
                        <div className="font-black text-slate-900">{formatINR(coach.hourly8hr80km)}</div>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200">
                        <div className="text-[10px] font-bold text-slate-400 uppercase">12h / 120km</div>
                        <div className="font-black text-slate-900">{formatINR(coach.hourly12hr120km)}</div>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200">
                        <div className="text-[10px] font-bold text-slate-400 uppercase">Min Km / Day</div>
                        <div className="font-black text-slate-900">{coach.minKmPerDay} km</div>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200">
                        <div className="text-[10px] font-bold text-slate-400 uppercase">Driver Batta</div>
                        <div className="font-black text-slate-900">{formatINR(coach.driverBatta)}/day</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-bold text-slate-700">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-amber-600" /> {coach.seating}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-amber-600" /> {coach.luggage}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Snowflake className="w-3.5 h-3.5 text-amber-600" /> {coach.acType}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Music className="w-3.5 h-3.5 text-amber-600" /> Audio &amp; Mic
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {coach.features.map((feat) => (
                        <span
                          key={feat}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md"
                        >
                          <CheckCircle2 className="w-3 h-3" /> {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 flex gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({ vehicleId: coach.id, mode: 'outstation', tripType: 'roundtrip' })
                    }
                    className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer"
                  >
                    Book {coach.shortName}
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${BRAND.name}, please share availability & pricing for ${coach.name}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Group Tour & Wedding Occasions */}
      <section className="py-12 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
            Built for Group Journeys Without Compromise
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {occasions.map((occ) => (
              <div key={occ.title} className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-2">
                <ShieldCheck className="w-6 h-6 text-amber-600" />
                <h3 className="font-display text-sm font-black text-slate-900">{occ.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{occ.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Interior & Exterior Coach Gallery */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
                Real Coach Interior &amp; Fleet Photos
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Inspect actual legroom, pushback recliners, ambient ceiling lighting &amp; wide luggage bays before you book.
              </p>
            </div>
            <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full">
              Click any photo to zoom
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coachGallery.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setSelectedPhoto(item)}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-lg transition-all text-left cursor-pointer"
              >
                <div className="relative h-52 bg-slate-950 flex items-center justify-center p-2">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase">
                    {item.tag}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-slate-900 flex items-center justify-center opacity-80 group-hover:opacity-100">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="p-3.5">
                  <div className="font-bold text-xs text-slate-900 leading-snug">{item.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Coach & Tour Posters */}
      <section className="py-12 sm:py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Vijayawada • Guntur • Amaravati • All Over India
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black mt-1">
                Special Bus, Mini Bus &amp; Tempo Tour Posters
              </h2>
            </div>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-5 py-2.5 rounded-xl bg-[#008a00] hover:bg-[#007500] text-white font-black text-xs inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Book Dispatch: {BRAND.phoneDisplay}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {busBanners.map((banner) => (
              <div
                key={banner.id}
                className="bg-slate-950 rounded-2xl overflow-hidden border border-white/10 flex flex-col justify-between"
              >
                <div className="relative h-64 bg-slate-950 flex items-center justify-center p-2">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.dataset.fallbackApplied) return;
                      img.dataset.fallbackApplied = '1';
                      img.src = banner.fallbackUrl;
                    }}
                    className="w-full h-full object-contain"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase">
                    {banner.tag}
                  </span>
                </div>
                <div className="p-4 space-y-1 bg-slate-900 border-t border-white/10">
                  <h3 className="font-display text-sm font-black text-white">{banner.title}</h3>
                  <p className="text-xs text-slate-400">{banner.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-slate-900 border border-white/15 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between text-white">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                  {selectedPhoto.tag}
                </span>
                <h3 className="font-display text-base font-black">{selectedPhoto.title}</h3>
              </div>
              <button
                type="button"
                aria-label="Close photo preview"
                onClick={() => setSelectedPhoto(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-slate-950 p-3 flex items-center justify-center max-h-[75vh]">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="max-h-[70vh] w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
