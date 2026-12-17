import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Users,
  CheckCircle2,
  Phone,
  Snowflake,
  ShieldCheck,
  Music,
  Briefcase,
  X,
  ZoomIn,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { LatestPagesStrip } from '../components/LatestPagesStrip';
import { FLEET } from '../data/fleet';
import { MEDIA } from '../assets/media';
import { BRAND, buildWhatsAppUrl, formatINR } from '../config/brand';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const BusAndMiniBusPage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCoachParam = searchParams.get('coach') || 'mini-bus';
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; title: string; tag: string } | null>(null);

  const coaches = useMemo(() => FLEET.filter((v) => v.category === 'traveller'), []);

  const heroMeta = useMemo(() => {
    if (activeCoachParam === 'force-urbania-12') {
      return {
        headline: '12 SEATER FORCE URBANIA RENTAL IN VIJAYAWADA',
        subtitleName: '12 Seater Force Urbania VIP Coach',
        image: MEDIA.urbaniaFront,
        coachId: 'force-urbania',
        groupDesc: '12 passengers in executive recliner seats with individual AC vents',
      };
    }
    if (activeCoachParam === 'force-urbania') {
      return {
        headline: '16 SEATER FORCE URBANIA RENTAL IN VIJAYAWADA',
        subtitleName: '16 Seater Force Urbania VIP Coach',
        image: MEDIA.urbaniaFront,
        coachId: 'force-urbania',
        groupDesc: '12 to 16 passengers in executive recliner seats with individual jet-style AC vents',
      };
    }
    if (activeCoachParam === 'luxury-bus-40') {
      return {
        headline: '40 SEATER LUXURY & SLEEPER BUS RENTAL VIJAYAWADA',
        subtitleName: '40 Seater AC Luxury & Sleeper Bus',
        image: MEDIA.bus40Exterior,
        coachId: 'luxury-bus-40',
        groupDesc: 'up to 40 passengers with 2x2 pushback seating or luxury sleeper beds',
      };
    }
    if (activeCoachParam === 'tempo-12') {
      return {
        headline: '12 SEATER TEMPO TRAVELLER RENTAL IN VIJAYAWADA',
        subtitleName: '12 Seater AC Tempo Traveller',
        image: MEDIA.fleetTraveller,
        coachId: 'tempo-traveller',
        groupDesc: '12 passengers for local events, pilgrimages and family outstation tours',
      };
    }
    if (activeCoachParam === 'tempo-traveller') {
      return {
        headline: '17 SEATER TEMPO TRAVELLER RENTAL IN VIJAYAWADA',
        subtitleName: '17 Seater AC Tempo Traveller',
        image: MEDIA.fleetTraveller,
        coachId: 'tempo-traveller',
        groupDesc: '12 to 17 passengers for pilgrimages, weddings and group highway excursions',
      };
    }
    return {
      headline: '19 / 26 SEATER MINI BUS RENTAL IN VIJAYAWADA',
      subtitleName: '19 / 26 Seater SML AC Mini Bus',
      image: MEDIA.fleetMinibus,
      coachId: 'mini-bus',
      groupDesc: 'up to 26 passengers for weddings, college excursions, corporate offsites and temple trips',
    };
  }, [activeCoachParam]);

  usePageSeo({
    title: `${heroMeta.subtitleName} | ${BRAND.name}`,
    description: `Rent Force Urbania (12 & 16s), Tempo Traveller (17s), 19/26-Seater SML AC Mini Buses & 40-Seater Luxury Seater/Sleeper Buses in Vijayawada, Guntur & Amaravati. Call ${BRAND.phoneDisplay}.`,
    keywords:
      'Tempo traveller Vijayawada, Vijayawada tempo traveller, Tempo traveller hire Vijayawada, Tempo traveller in Vijayawada, Urbaniya tempo traveller, Urbania tempo traveller, Mini bus Vijayawada, Mini bus service vijayawada, Vijayawada mini bus, Urbania 16 seater rental, Vijayawada urbaniya 16 seater, Bus rental for Vijayawada local travel, 12 seater for sarvaniya, 24 seater mini bus, 40 seater luxury bus Vijayawada',
  });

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
    { title: 'Family Holidays and Group Outings', desc: 'Travel together for holidays, reunions and weekend breaks with flexible meal & sightseeing stops.' },
    { title: 'Weddings and Receptions', desc: 'Arrange punctual guest shuttles between homes, railway stations, hotels and function halls.' },
    { title: 'Corporate Travel and Team Outings', desc: 'Book organised group transport for meetings, conferences and company team offsites.' },
    { title: 'School and College Visits', desc: 'Safe GPS-monitored institutional excursions and study tours with experienced highway crew.' },
    { title: 'Pilgrimages and Temple Tours', desc: 'Plan devotional yatras to Srisailam, Tirupati, Annavaram, Dwaraka Tirumala and Shirdi.' },
    { title: 'Private Functions and Community Events', desc: 'Group movement for birthdays, anniversaries, cultural festivals and association gatherings.' },
  ];

  const outstationOptions = [
    { route: 'Vijayawada to Srisailam', note: 'For family pilgrimages and devotional group tours.' },
    { route: 'Vijayawada to Tirupati', note: 'For temple visits and extended multi-day yatras.' },
    { route: 'Vijayawada to Annavaram & Dwaraka Tirumala', note: 'Customised coastal pilgrimage group outings.' },
    { route: 'Vijayawada to Rajahmundry', note: 'For sightseeing, functions and family visits.' },
    { route: 'Vijayawada to Vizag and Araku', note: 'For multi-day group holidays and coastal tours.' },
    { route: 'Vijayawada to Hyderabad', note: 'For corporate events, weddings and city sightseeing.' },
    { route: 'Vijayawada to Bengaluru or Chennai', note: 'For business conferences, institutional and group travel.' },
    { route: 'Vijayawada to Srikakulam or Vizianagaram', note: 'For family gatherings, events and local visits.' },
    { route: 'Vijayawada to Shirdi & Goa', note: 'For longer pilgrimage & holiday tours with overnight halts.' },
  ];

  const shareText = encodeURIComponent(
    `${heroMeta.subtitleName} in Vijayawada — ${BRAND.name}. Call ${BRAND.phoneDisplay}`
  );

  return (
    <div className="bg-white text-neutral-900">
      {/* 1. MOBILE & DESKTOP ARTICLE HERO HEADER — Matches Screenshots 19-20 */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-8 space-y-5">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'mini-bus', label: '19 / 26 Seater Mini Bus' },
            { id: 'force-urbania-12', label: '12 Seater Force Urbania' },
            { id: 'force-urbania', label: '16 Seater Force Urbania' },
            { id: 'tempo-12', label: '12 Seater Tempo' },
            { id: 'tempo-traveller', label: '17 Seater Tempo' },
            { id: 'luxury-bus-40', label: '40 Seater Luxury Bus' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSearchParams({ coach: tab.id })}
              className={`px-3.5 py-1.5 text-xs font-bold border cursor-pointer transition-colors ${
                activeCoachParam === tab.id
                  ? 'bg-[#001B8E] text-white border-[#001B8E]'
                  : 'bg-slate-50 text-neutral-800 border-slate-300 hover:border-[#001B8E]'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <Link
            to="/car-rental"
            className="px-3.5 py-1.5 text-xs font-bold border border-emerald-600 text-emerald-700 bg-emerald-50 hover:bg-emerald-100"
          >
            4 &amp; 7 Seater Cabs →
          </Link>
        </div>

        <h1 className="font-condensed text-[28px] sm:text-4xl font-extrabold uppercase tracking-tight text-neutral-950 leading-tight">
          {heroMeta.headline}
        </h1>

        <div className="bg-slate-100 border border-slate-200 h-[250px] sm:h-[400px] flex items-center justify-center overflow-hidden">
          <img
            src={heroMeta.image}
            alt={heroMeta.headline}
            className="w-full h-full object-contain"
          />
        </div>

        {/* 4-Tile Centered Social Share Bar — Matches Screenshot 20 */}
        <div className="flex justify-center">
          <div className="inline-grid grid-cols-4 overflow-hidden shadow-xs">
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(BRAND.website)}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Share on Facebook"
              className="w-16 h-11 bg-[#4E71A8] text-white font-bold flex items-center justify-center"
            >
              f
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${shareText}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Share on X"
              className="w-16 h-11 bg-black text-white font-bold flex items-center justify-center"
            >
              𝕏
            </a>
            <Link
              to="/tariff"
              aria-label="View Coach Tariffs"
              className="w-16 h-11 bg-[#CA212A] text-white font-serif italic font-bold flex items-center justify-center"
            >
              P
            </Link>
            <a
              href={buildWhatsAppUrl(`Hello ${BRAND.name}, please share availability for ${heroMeta.subtitleName}.`)}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Enquiry"
              className="w-16 h-11 bg-[#59C156] text-white flex items-center justify-center"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL COACH ARTICLE FLOW — Matches Screenshots 20-30 */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-8 space-y-8">
        <div className="space-y-3">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900">
            {heroMeta.subtitleName} in Vijayawada &ndash; {BRAND.name}
          </h2>
          <p className="text-[15px] leading-relaxed text-neutral-800">
            Organise convenient group transportation with{' '}
            <strong>{BRAND.name}&rsquo;s {heroMeta.subtitleName} in Vijayawada</strong>. Whether you are planning a family holiday, wedding transfer, corporate outing, educational visit or pilgrimage, a dedicated coach keeps everyone together and simplifies travel arrangements.
          </p>
          <p className="text-[15px] leading-relaxed text-neutral-800">
            With seating for {heroMeta.groupDesc}, our coaches serve local functions across Vijayawada, Guntur &amp; Amaravati as well as multi-day outstation tours across South India with an experienced chauffeur handling driving and navigation.
          </p>
        </div>

        {/* Why Choose Section */}
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900">
            Why Choose {heroMeta.subtitleName} in Vijayawada?
          </h2>
          {[
            {
              title: 'Suitable for Group Travel',
              body: `Designed for extended families, wedding guests, corporate teams and tour groups (${heroMeta.groupDesc}). Confirm exact seating configuration when booking.`,
            },
            {
              title: 'Easier Travel Coordination',
              body: 'One shared coach makes it simpler to organise departures, meal breaks and arrivals so your entire group follows a unified itinerary without splitting across smaller vehicles.',
            },
            {
              title: 'Comfortable Local & Outstation Travel',
              body: 'Air-conditioned interiors and reclining seats keep passengers comfortable on both local venue loops and full-day highway journeys.',
            },
            {
              title: 'Flexible Rental Arrangements',
              body: 'Book transportation for a short 8h/80km local transfer, 12h/120km wedding schedule, or multi-day interstate tour.',
            },
            {
              title: 'Chauffeur-Driven Convenience',
              body: 'Verified highway chauffeurs manage traffic, parking and ghat routes while your group relaxes together.',
            },
          ].map((b) => (
            <div key={b.title} className="space-y-1">
              <h3 className="font-display text-xl font-normal text-neutral-900">{b.title}</h3>
              <p className="text-[15px] leading-relaxed text-neutral-800">{b.body}</p>
            </div>
          ))}
        </div>

        {/* Features List */}
        <div className="space-y-3">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900">
            Features of Our {heroMeta.subtitleName}
          </h2>
          <p className="text-[15px] text-neutral-800">
            Depending on the selected coach, available features include:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-[15px] text-neutral-800">
            <li>Air-conditioned passenger cabin</li>
            <li>Comfortable reclining or pushback seats</li>
            <li>Convenient legroom and aisle access</li>
            <li>Clean interiors and sanitised upholstery</li>
            <li>Large panoramic windows for sightseeing</li>
            <li>Window curtains for highway shade and privacy</li>
            <li>Storage bays and overhead racks for luggage</li>
            <li>Music &amp; microphone system for onboard groups</li>
            <li>Cabin lighting and mobile charging facilities</li>
          </ul>
          <p className="text-[15px] leading-relaxed text-neutral-800">
            <strong>Confirm amenities and luggage capacity before booking.</strong> Share large equipment, gift boxes or special seating details while requesting a quote on {BRAND.phoneDisplay}.
          </p>
        </div>

        {/* Suitable Occasions */}
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900">
            Suitable for Different Travel Occasions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {occasions.map((occ) => (
              <div key={occ.title} className="bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                <ShieldCheck className="w-5 h-5 text-[#001B8E]" />
                <h3 className="font-bold text-sm text-neutral-950">{occ.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{occ.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Outstation Travel Options from Vijayawada (Screenshot 29-30) */}
        <div className="space-y-3">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900">
            Outstation Travel Options from Vijayawada
          </h2>
          <p className="text-[15px] text-neutral-800">
            Our <strong>Mini Buses, Force Urbanias, Tempo Travellers &amp; 40-Seater Coaches</strong> can be arranged for:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-[15px] text-neutral-800">
            {outstationOptions.map((opt) => (
              <li key={opt.route}>
                <strong>{opt.route}:</strong> {opt.note}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. COACH PRICING CARDS */}
      <section className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-950">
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
                className={`bg-white border shadow-xs flex flex-col justify-between overflow-hidden ${
                  coach.id === heroMeta.coachId ? 'border-2 border-[#001B8E] shadow-md' : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="relative h-60 bg-slate-950 flex items-center justify-center p-2">
                    <img
                      src={coach.image}
                      alt={coach.name}
                      className="w-full h-full object-contain"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-white text-[#001B8E] text-[10px] font-extrabold uppercase">
                      {coach.seating}
                    </span>
                    <span className="absolute top-3 right-3 px-3 py-0.5 bg-[#001B8E] text-white text-xs font-extrabold">
                      ₹{coach.outstationRatePerKm}/km
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-neutral-950">{coach.name}</h3>
                      <p className="text-xs text-slate-600 mt-1">{coach.idealFor}</p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      <div className="bg-slate-50 p-2 border border-slate-200">
                        <div className="text-[10px] font-bold text-slate-400 uppercase">8h / 80km</div>
                        <div className="font-extrabold text-neutral-950">{formatINR(coach.hourly8hr80km)}</div>
                      </div>
                      <div className="bg-slate-50 p-2 border border-slate-200">
                        <div className="text-[10px] font-bold text-slate-400 uppercase">12h / 120km</div>
                        <div className="font-extrabold text-neutral-950">{formatINR(coach.hourly12hr120km)}</div>
                      </div>
                      <div className="bg-slate-50 p-2 border border-slate-200">
                        <div className="text-[10px] font-bold text-slate-400 uppercase">Min Km / Day</div>
                        <div className="font-extrabold text-neutral-950">{coach.minKmPerDay} km</div>
                      </div>
                      <div className="bg-slate-50 p-2 border border-slate-200">
                        <div className="text-[10px] font-bold text-slate-400 uppercase">Driver Batta</div>
                        <div className="font-extrabold text-neutral-950">{formatINR(coach.driverBatta)}/day</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-bold text-slate-700">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#001B8E]" /> {coach.seating}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-[#001B8E]" /> {coach.luggage}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Snowflake className="w-3.5 h-3.5 text-[#001B8E]" /> AC Cabin
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Music className="w-3.5 h-3.5 text-[#001B8E]" /> Audio &amp; Mic
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {coach.features.map((feat) => (
                        <span
                          key={feat}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5"
                        >
                          <CheckCircle2 className="w-3 h-3" /> {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({ vehicleId: coach.id, mode: 'outstation', tripType: 'roundtrip' })
                    }
                    className="flex-1 py-2.5 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-xs cursor-pointer"
                  >
                    Book {coach.shortName}
                  </button>
                  <a
                    href={`tel:${BRAND.phoneRaw}`}
                    className="px-4 py-2.5 bg-[#001B8E] hover:bg-[#001366] text-white font-bold text-xs inline-flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 fill-white" />
                    <span>{BRAND.phoneDigitsZero}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REAL COACH INTERIOR & EXTERIOR GALLERY */}
      <section id="gallery" className="py-12 bg-white border-t border-slate-200 scroll-mt-44">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-950">
                Real Coach Interior &amp; Fleet Photos
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Inspect actual legroom, pushback recliners, ambient lighting &amp; luggage bays before booking.
              </p>
            </div>
            <span className="text-xs font-bold text-[#001B8E] bg-blue-50 border border-blue-200 px-3 py-1">
              Click any photo to zoom
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coachGallery.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setSelectedPhoto(item)}
                className="group bg-white border border-slate-200 hover:shadow-md transition-all text-left cursor-pointer"
              >
                <div className="relative h-48 bg-slate-950 flex items-center justify-center p-2">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#001B8E] text-white text-[10px] font-bold uppercase">
                    {item.tag}
                  </span>
                  <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white/90 text-neutral-900 flex items-center justify-center">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="p-3">
                  <div className="font-bold text-xs text-neutral-900 leading-snug">{item.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SPECIAL BUS, MINI BUS & TEMPO TOUR POSTERS */}
      <section className="py-12 bg-[#001B8E] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-200">
                Vijayawada • Guntur • Amaravati • All Over India
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
                Special Bus, Mini Bus &amp; Tempo Tour Posters
              </h2>
            </div>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-5 py-2.5 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-xs inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Book Dispatch: {BRAND.phoneDisplay}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {busBanners.map((banner) => (
              <div
                key={banner.id}
                className="bg-slate-950 border border-white/15 flex flex-col justify-between"
              >
                <div className="relative h-60 bg-slate-950 flex items-center justify-center p-2">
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
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#22A84A] text-white text-[10px] font-extrabold uppercase">
                    {banner.tag}
                  </span>
                </div>
                <div className="p-4 space-y-1 bg-[#0B0B0B] border-t border-white/10">
                  <h3 className="font-display text-sm font-extrabold text-white">{banner.title}</h3>
                  <p className="text-xs text-slate-400">{banner.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LATEST PAGES — Shows all other Coaches, Cars & Popular Routes except current page */}
      <LatestPagesStrip />

      {/* Photo Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-neutral-950 border border-white/15 max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between text-white">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-300">
                  {selectedPhoto.tag}
                </span>
                <h3 className="font-display text-base font-extrabold">{selectedPhoto.title}</h3>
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
            <div className="bg-black p-3 flex items-center justify-center max-h-[75vh]">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
