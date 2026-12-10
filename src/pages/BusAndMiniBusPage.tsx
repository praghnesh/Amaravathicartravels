import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Sparkles,
  MapPin,
  Phone,
  MessageCircle,
  ArrowRight,
  Eye,
  Target,
  Bus,
  Compass,
  Briefcase,
  GraduationCap,
  Users,
  Star,
  ChevronDown,
  Camera,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { MEDIA } from '../assets/media';
import { FLEET } from '../data/fleet';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

interface LightboxPhoto {
  title: string;
  image: string;
  fallback: string;
  tag: string;
  caption?: string;
}

export const BusAndMiniBusPage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [lightbox, setLightbox] = useState<{
    photos: LightboxPhoto[];
    index: number;
  } | null>(null);

  usePageSeo({
    title:
      'Bus & Mini Bus Rentals Vijayawada | Force Urbania, Tempo Traveller, 24 & 40-Seater AC Luxury Bus — Amaravathi Car Travels',
    description:
      'Rent 12 & 16 Seater Force Urbania, 12 to 17 Seater AC Tempo Traveller, 16/19/24/27 Seater SML Mini Bus & 40-Seater AC Seater/Sleeper Luxury Buses in Vijayawada, Guntur & Amaravati. Corporate events, weddings, school tours & Tirupati / Srisailam / Sabarimala pilgrimage packages. Call +91 93935 91444.',
  });

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((p) => (p ? { ...p, index: (p.index + 1) % p.photos.length } : null));
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((p) =>
          p ? { ...p, index: (p.index - 1 + p.photos.length) % p.photos.length } : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const urbania = FLEET.find((v) => v.id === 'force-urbania');
  const traveller = FLEET.find((v) => v.id === 'tempo-traveller');
  const miniBus = FLEET.find((v) => v.id === 'mini-bus');
  const luxuryBus = FLEET.find((v) => v.id === 'luxury-bus-40');

  const whyChooseUs = [
    {
      title: 'Quick & Easy Group Booking',
      desc: 'Hassle-free reservation for Force Urbania, Tempo Traveller, Mini Bus & 40-Seater Buses via phone or WhatsApp with instant confirmation.',
      icon: Clock,
    },
    {
      title: 'Transparent Pricing & Clear Inclusions',
      desc: 'Honest itemized quotations covering per-km or package rates, driver allowance, tolls & parking parameters explained upfront with zero hidden charges.',
      icon: CheckCircle2,
    },
    {
      title: 'Well-Maintained AC Bus & Van Fleet',
      desc: 'Clean pushback interiors, spotless sleeper linens, fresh window curtains, LED lighting & strict preventive inspection before every trip.',
      icon: Sparkles,
    },
    {
      title: 'Experienced Coach & Ghat Drivers',
      desc: 'Polite, uniformed heavy-vehicle & ghat-route specialist drivers trusted for Tirumala, Srisailam, Sabarimala & interstate highways.',
      icon: ShieldCheck,
    },
    {
      title: '24/7 Dispatch & On-Trip Support',
      desc: 'Round-the-clock customer assistance from Benz Circle, Vijayawada for ongoing tours, school excursions & wedding logistics.',
      icon: Award,
    },
    {
      title: 'Multi-Point Group Pickups',
      desc: 'Coordinated doorstep, railway station & hotel pickups across Vijayawada, Guntur, Amaravati, Tenali & Hyderabad.',
      icon: MapPin,
    },
  ];

  const busServicesList = [
    {
      title: 'Local Bus & Mini Bus Rentals',
      desc: '8 Hours / 80 Kms & 12 Hours / 120 Kms local city packages for family functions, shopping, weddings & Vijayawada sightseeing.',
      icon: Bus,
      vehicleId: 'mini-bus',
    },
    {
      title: 'Outstation & Pilgrimage Tours',
      desc: 'Custom group itineraries to Tirupati, Srisailam, Sabarimala, Bhadrachalam, Hyderabad, Bengaluru, Chennai, Vizag & Goa.',
      icon: Compass,
      vehicleId: 'force-urbania',
    },
    {
      title: 'Corporate & Wedding Guest Shuttles',
      desc: 'Organized travel for company retreats, conferences, staff transport & marriage barat movements with dedicated fleet coordination.',
      icon: Briefcase,
      vehicleId: 'luxury-bus-40',
    },
    {
      title: 'School, College & Group Excursions',
      desc: 'Safe, GPS-monitored SML Mini Buses, Tempo Travellers & 40-Seater Coaches for educational field trips, industrial visits & picnics.',
      icon: GraduationCap,
      vehicleId: 'tempo-traveller',
    },
  ];

  const fleetCategories = [
    {
      name: 'Force Urbania (12 & 16 Seater)',
      tag: 'VIP Luxury Coach',
      seats: '12 / 16+1 Seater AC',
      desc: 'Premium standing cabin, reclining lounge seats, individual jet-style AC vents & car-like air suspension for VIP families & executives.',
      rate: `₹${urbania?.outstationRatePerKm ?? 30}/km`,
      hourly8hr: urbania?.hourly8hr80km ?? 5500,
      hourly12hr: urbania?.hourly12hr120km ?? 7200,
      image: MEDIA.urbaniaFront,
      vehicleId: 'force-urbania',
    },
    {
      name: 'Force Tempo Traveller (12–17 Seater)',
      tag: 'Group Sightseeing',
      seats: '12 / 16 / 17 Seater AC',
      desc: 'Pushback Maharaja seating, panoramic windows, ample overhead racks & rear luggage space — top choice for temple trips & weekend tours.',
      rate: `₹${traveller?.outstationRatePerKm ?? 24}/km`,
      hourly8hr: traveller?.hourly8hr80km ?? 4500,
      hourly12hr: traveller?.hourly12hr120km ?? 6000,
      image: MEDIA.aboutTempo16,
      vehicleId: 'tempo-traveller',
    },
    {
      name: 'SML AC Mini Bus (16, 19, 24 & 27 Seater)',
      tag: 'Mid-Size Group Coach',
      seats: '16 / 19 / 24 / 27 Seater AC',
      desc: 'Clean SML Mini Bus with red-carpet aisle, 2×2 wrapped pushback seats, public address mic & under-bay luggage storage.',
      rate: `₹${miniBus?.outstationRatePerKm ?? 35}/km`,
      hourly8hr: miniBus?.hourly8hr80km ?? 6000,
      hourly12hr: miniBus?.hourly12hr120km ?? 7800,
      image: MEDIA.fleetMinibus,
      vehicleId: 'mini-bus',
    },
    {
      name: 'Luxury AC Seater & Sleeper Buses (30–50 Seater)',
      tag: 'Mega Events & Yatras',
      seats: '30 / 40 / 50 Seater AC & Sleeper',
      desc: 'Volvo-style 2×2 pushback luxury buses and VIP dual-AC sleeper coaches with LED lighting, audio system & massive luggage bays.',
      rate: `₹${luxuryBus?.outstationRatePerKm ?? 48}/km`,
      hourly8hr: luxuryBus?.hourly8hr80km ?? 9500,
      hourly12hr: luxuryBus?.hourly12hr120km ?? 12500,
      image: MEDIA.bus40Exterior,
      vehicleId: 'luxury-bus-40',
    },
  ];

  const popularGroupPackages = [
    {
      title: 'Tirupati & Tirumala Group Package',
      badge: 'Pilgrimage Favorite',
      details: 'Kapila Theertham • Alamelumangapuram • Srikalahasti • Kanipakam',
      vehicles: 'Urbania • Tempo Traveller • Mini Bus • 40-Seater Bus',
    },
    {
      title: 'Srisailam Mallikarjuna & Sabarimala Yatras',
      badge: 'Verified Ghat Drivers',
      details: 'Nallamala Forest • Sakshi Ganapati • Srisailam Dam • Multi-State Sabarimala Tours',
      vehicles: '12/16s Tempo • SML Mini Bus • Sleeper Coach',
    },
    {
      title: 'Vizag, Araku, Srikakulam & Bhadrachalam',
      badge: 'Coastal & Valley',
      details: 'Simhachalam • RK Beach • Borra Caves • Araku Valley • Annavaram • Vizianagaram',
      vehicles: '16s Force Urbania • 24s Mini Bus • 40s AC Coach',
    },
    {
      title: 'Hyderabad, Bengaluru, Chennai & Goa Tours',
      badge: 'Multi-Day Interstate',
      details: 'Vijayawada Sightseeing • College Industrial Visits • Corporate Retreats & Family Holidays',
      vehicles: 'AC Luxury Coaches • Sleeper Buses • Urbania VIP',
    },
  ];

  // Pure Bus, Mini Bus, Force Urbania & Tempo Traveller Posters ONLY (Zero Car Posters)
  const busPosterGallery: LightboxPhoto[] = [
    ...MEDIA.aboutPosters
      .filter((p) =>
        [
          'about-all-buses',
          'about-telugu-buses',
          'about-tempo-16',
          'about-tours-16',
          'about-urbania-poster',
          'about-minibus-poster',
        ].includes(p.id)
      )
      .map((p) => ({
        title: p.title,
        image: p.image,
        fallback: p.fallbackUrl,
        tag: p.tag,
        caption: p.caption,
      })),
    ...MEDIA.banners
      .filter((b) =>
        ['promo-sleeper-bus', 'promo-urbania-16', 'promo-luxury-bus', 'promo-telugu-bus-tours'].includes(
          b.id
        )
      )
      .map((b) => ({
        title: b.title,
        image: b.image,
        fallback: b.fallbackUrl,
        tag: b.badge,
        caption: b.subtitle,
      })),
  ];

  // Real Bus, Mini Bus, Force Urbania & Tempo Interior/Exterior Gallery (12 Full Photos)
  const realFleetPhotos: LightboxPhoto[] = [
    {
      title: 'Force Urbania VIP Exterior',
      image: MEDIA.urbaniaFront,
      fallback: '/images/urbania-front.jpg',
      tag: 'Force Urbania',
      caption: 'Brand-new Force Urbania front view ready for VIP weddings & outstation group tours.',
    },
    {
      title: 'Force Urbania Pushback Seats',
      image: MEDIA.urbaniaSeats,
      fallback: '/images/urbania-seats.jpg',
      tag: 'Urbania Seats',
      caption: 'Plush ergonomic recliner seats with armrests, privacy curtains & side AC controls.',
    },
    {
      title: 'Force Urbania Full Cabin',
      image: MEDIA.urbaniaCabin,
      fallback: '/images/urbania-cabin.jpg',
      tag: '16-Seater Cabin',
      caption: 'High-roof standing aisle, spacious legroom & overhead baggage racks.',
    },
    {
      title: 'Force Urbania Executive Cockpit',
      image: '/images/urbania-cockpit.jpg',
      fallback: MEDIA.urbaniaFront,
      tag: 'Modern Cockpit',
      caption: 'Ergonomic digital cockpit & smooth suspension comfort engineered for long highways.',
    },
    {
      title: 'Force Tempo Traveller (12–17s)',
      image: MEDIA.fleetTraveller,
      fallback: '/images/fleet-traveller.jpg',
      tag: 'Tempo Traveller',
      caption: 'Classic 12 to 17-seater AC Tempo Traveller for Tirupati, Srisailam & family trips.',
    },
    {
      title: 'SML AC Mini Bus Exterior',
      image: MEDIA.fleetMinibus,
      fallback: '/images/fleet-minibus.jpg',
      tag: 'Mini Bus',
      caption: '16, 19, 24 & 27-seater SML Mini Bus ideal for schools, colleges & wedding guests.',
    },
    {
      title: 'SML Mini Bus Red-Carpet Cabin',
      image: MEDIA.minibusInterior,
      fallback: '/images/minibus-interior.jpg',
      tag: 'Mini Bus Interior',
      caption: 'Spotless 2×2 wrapped recliner seats, red-carpet aisle & overhead AC ducting.',
    },
    {
      title: '40-Seater AC Luxury Bus',
      image: MEDIA.bus40Exterior,
      fallback: '/images/bus40-exterior.jpg',
      tag: '40-Seater Bus',
      caption: 'Volvo-style 40-seater AC coach for large family yatras, events & college tours.',
    },
    {
      title: 'Luxury 2×2 Leather Pushback Bus',
      image: MEDIA.bus40MercedesInterior,
      fallback: '/images/bus40-mercedes-interior.jpg',
      tag: '2×2 Luxury Seats',
      caption: 'Premium white & navy leather 2×2 recliner seats with LED aisle strip lighting.',
    },
    {
      title: 'Curtained 2×2 Coach Interior',
      image: MEDIA.bus40Interior,
      fallback: '/images/bus40-interior.jpg',
      tag: 'Coach Cabin',
      caption: 'Clean headrest covers, wide central aisle & full-length luggage shelves.',
    },
    {
      title: 'AC Luxury White Sleeper Berths',
      image: MEDIA.bus40SleeperWhite,
      fallback: '/images/bus40-sleeper-white.jpg',
      tag: 'Sleeper Bus',
      caption: 'Fresh white bedsheets, pillows & privacy curtains for overnight interstate yatras.',
    },
    {
      title: 'VIP Dual-AC Sleeper Cabins',
      image: MEDIA.bus40SleeperGold,
      fallback: '/images/bus40-sleeper-gold.jpg',
      tag: 'VIP Sleeper',
      caption: 'Quilted gold-beige sleeper berths with personal AC louvers & reading lights.',
    },
  ];

  const testimonials = [
    {
      name: 'Ramesh Babu K.',
      trip: 'Force Urbania 16-Seater • Tirupati Tour',
      quote:
        'Booked a brand-new Force Urbania from Vijayawada for our 15-member family Tirumala yatra. Freezing AC, plush pushback seats, expert ghat driver & honest transparent billing.',
    },
    {
      name: 'Lakshmi Narayana M.',
      trip: '40-Seater Bus + SML Mini Bus • Wedding',
      quote:
        'Hired a 40-seater luxury bus and SML mini bus for our marriage guests in Vijayawada & Guntur. Punctual pickup, spotless red-carpet interiors & hassle-free coordination.',
    },
    {
      name: 'Dr. Kavitha S.',
      trip: '16-Seater Tempo Traveller • Srisailam',
      quote:
        'Reserved a Tempo Traveller for our group Srisailam temple tour. Everything — driver batta, tolls & route timings — was explained upfront on WhatsApp with zero surprises.',
    },
  ];

  const busFaqs = [
    {
      q: 'What bus & tempo services does Amaravathi Car Travels offer?',
      a: 'We offer Force Urbania (12 & 16-seater), Tempo Travellers (12 & 16–17 seater), SML Mini Buses (16, 19, 24 & 27-seater), and 40-Seater AC Seater & Sleeper Buses for local hourly rentals, weddings, school excursions, corporate outings & interstate pilgrimage packages.',
    },
    {
      q: 'Are buses and tempo travellers available for both local and outstation trips?',
      a: 'Yes! We operate local 8h/80km & 12h/120km city packages inside Vijayawada, Guntur & Amaravati as well as multi-day outstation trips across Andhra Pradesh, Telangana, Tamil Nadu, Karnataka, Kerala (Sabarimala) & Goa.',
    },
    {
      q: 'Do all bus, mini bus & tempo rentals include experienced drivers?',
      a: 'Yes, every Force Urbania, Tempo Traveller, Mini Bus & 40-Seater Coach comes with a uniformed, background-verified commercial heavy-vehicle driver experienced in highway and hill ghat driving.',
    },
    {
      q: 'How can I book a Bus, Mini Bus or Force Urbania?',
      a: `Call or WhatsApp ${BRAND.phoneDisplay} (09393591444) anytime 24/7 with your travel dates, passenger count, pickup location & itinerary to receive an instant transparent quotation.`,
    },
  ];

  const renderPhotoGrid = (photos: LightboxPhoto[], heightClass = 'h-56') => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      {photos.map((item, idx) => (
        <div
          key={`${item.title}-${idx}`}
          onClick={() => setLightbox({ photos, index: idx })}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setLightbox({ photos, index: idx });
            }
          }}
          className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col"
        >
          <div className={`relative ${heightClass} bg-slate-950 flex items-center justify-center p-2`}>
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src !== item.fallback) {
                  target.src = item.fallback;
                }
              }}
              className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
            />
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-slate-950/90 text-amber-300 border border-amber-400/40 text-[10px] font-black uppercase">
              {item.tag}
            </span>
            <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-slate-950/80 text-white group-hover:bg-amber-500 group-hover:text-slate-950 border border-white/20 flex items-center justify-center transition-colors">
              <ZoomIn className="w-4 h-4" />
            </span>
          </div>
          <div className="p-3.5 text-center space-y-1">
            <div className="font-display text-sm font-black text-slate-900">{item.title}</div>
            {item.caption && (
              <div className="text-[11px] text-slate-500 line-clamp-2">{item.caption}</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* 1. HERO / GROUP TRANSPORT BANNER */}
      <section className="relative bg-[#090d16] text-white py-14 sm:py-20 border-b border-amber-500/20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.14),transparent_55%)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-black uppercase tracking-widest">
              <Bus className="w-3.5 h-3.5" />
              {BRAND.name} • Bus, Mini Bus &amp; Tempo Rentals
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Luxury Buses, Mini Buses, Force Urbania &amp;{' '}
              <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
                Tempo Travellers in Vijayawada
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Specialized group transportation by <strong className="text-white">{BRAND.name}</strong>{' '}
              for family holidays, corporate retreats, weddings, school excursions &amp; Tirupati /
              Srisailam / Sabarimala pilgrimage tours across Andhra Pradesh, Telangana &amp; South India.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="px-5 py-3 rounded-xl bg-[#008a00] hover:bg-[#007500] text-white font-black text-sm inline-flex items-center gap-2 shadow-lg transition-all"
              >
                <Phone className="w-4 h-4 fill-white text-white" />
                <span>Call {BRAND.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${BRAND.name}! I would like a quote for Bus / Mini Bus / Force Urbania / Tempo Traveller rental.`
                )}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm inline-flex items-center gap-2 shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Group Quote</span>
              </a>
              <button
                type="button"
                onClick={() => openBooking({ mode: 'outstation', vehicleId: 'force-urbania' })}
                className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm inline-flex items-center gap-1.5 shadow-lg transition-all cursor-pointer"
              >
                <span>Book Bus / Tempo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Hero Visual Spotlight (Multi-Bus Lineup Poster) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border-2 border-amber-400/50 bg-slate-950 shadow-2xl p-2">
              <div
                onClick={() => setLightbox({ photos: busPosterGallery, index: 0 })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightbox({ photos: busPosterGallery, index: 0 });
                  }
                }}
                className="relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center cursor-pointer group"
              >
                <img
                  src={MEDIA.aboutAllBuses}
                  alt={`${BRAND.name} Luxury Bus, Sleeper Bus & Mini Bus Fleet`}
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-slate-950/80 text-white border border-white/20 flex items-center justify-center">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
              <div className="p-3.5 bg-slate-900/95 rounded-b-2xl flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">
                    12s • 16s • 24s Mini Bus • 40s Coach
                  </div>
                  <div className="text-sm font-black text-white">
                    {BRAND.name} • {BRAND.phoneDisplay}
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-black">
                  24/7 Dispatch
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
        {/* 2. WELCOME / ABOUT OUR BUS & TEMPO DIVISION + 4-PHOTO COLLAGE */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold uppercase tracking-wider">
              Welcome to {BRAND.name} Bus &amp; Coach Wing
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Your Preferred Group Travel Partner in Vijayawada
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Headquartered at Benz Circle, Vijayawada, <strong className="text-slate-900">{BRAND.name}</strong>{' '}
              is a specialized rental provider for <strong className="text-slate-900">Force Urbania (12 &amp; 16 Seater)</strong>,{' '}
              <strong className="text-slate-900">AC Tempo Travellers (12 to 17 Seater)</strong>,{' '}
              <strong className="text-slate-900">SML Mini Buses (16, 19, 24 &amp; 27 Seater)</strong>, and{' '}
              <strong className="text-slate-900">30 to 50-Seater AC Seater &amp; Sleeper Luxury Buses</strong>.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              From structured sightseeing itineraries to multi-day corporate trips, college field visits,
              marriage guest transfers &amp; pilgrimage tours, we ensure clean AC vehicles, polite local
              drivers, and transparent billing covering driver allowance, tolls &amp; parking upfront.
            </p>

            {/* 4 Key Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
              {[
                { value: BRAND.yearsExperience, label: 'Years Experience' },
                { value: '12–50s', label: 'Bus & Van Seating' },
                { value: BRAND.happyTravelers, label: 'Happy Group Trips' },
                { value: '24/7', label: 'Coach Support' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs text-center"
                >
                  <div className="font-display text-2xl font-black text-amber-600">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold text-slate-600 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Real Bus/Tempo Collage Photos */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-lg space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { img: MEDIA.urbaniaFront, alt: 'Force Urbania 16-Seater Coach' },
                  { img: MEDIA.aboutTempo16, alt: '16-Seater AC Tempo Traveller' },
                  { img: MEDIA.minibusInterior, alt: 'SML Mini Bus Red-Carpet Interior' },
                  { img: MEDIA.bus40Exterior, alt: '40-Seater AC Luxury Tourist Coach' },
                ].map((c) => (
                  <div
                    key={c.alt}
                    className="h-44 rounded-2xl bg-slate-950 overflow-hidden flex items-center justify-center p-1"
                  >
                    <img src={c.img} alt={c.alt} className="w-full h-full object-contain" />
                  </div>
                ))}
              </div>
              <div className="text-center text-xs font-semibold text-slate-500 pt-1">
                Force Urbania 16s • Tempo Traveller • SML Mini Bus • 40-Seater AC Luxury &amp; Sleeper Bus
              </div>
            </div>
          </div>
        </section>

        {/* 3. VISION & MISSION */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-700 flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h2 className="font-display text-2xl font-black text-slate-900">Our Vision</h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              To become the preferred group travel partner in Vijayawada, Guntur &amp; Amaravati by
              delivering dependable bus, mini bus, Force Urbania &amp; Tempo Traveller transport paired
              with attentive customer care and effortless journeys.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-700 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="font-display text-2xl font-black text-slate-900">Our Mission</h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {[
                'Provide comfortable, reasonably priced transportation for 12 to 50+ passenger group sizes.',
                'Maintain clean, sanitized buses & coaches with close attention to passenger comfort.',
                'Support organized group travel with clear communication & punctual coordinated pickups.',
                'Offer transparent quotations explaining driver allowances, tolls & parking parameters upfront.',
                'Continuously improve our coach fleet and service quality from guest feedback.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. BUS & MINI BUS FLEET LINEUP + HOURLY PACKAGES */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold uppercase tracking-wider mb-2">
                <Users className="w-3.5 h-3.5" />
                Our Bus, Mini Bus &amp; Tempo Fleet
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
                Coaches Tailored for Every Group Size
              </h2>
            </div>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-4 py-2.5 rounded-xl bg-[#008a00] hover:bg-[#007500] text-white font-black text-xs sm:text-sm inline-flex items-center gap-2 shadow"
            >
              <Phone className="w-4 h-4 fill-white text-white" />
              <span>Enquire: 09393591444</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {fleetCategories.map((f) => (
              <div
                key={f.name}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 bg-slate-950 flex items-center justify-center p-2">
                    <img src={f.image} alt={f.name} className="w-full h-full object-contain" />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-slate-900 text-[10px] font-black uppercase">
                      {f.tag}
                    </span>
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-xs font-black">
                      {f.rate}
                    </span>
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="text-[11px] font-extrabold text-amber-700 uppercase">
                      {f.seats}
                    </div>
                    <h3 className="font-display text-base font-black text-slate-900">{f.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{f.desc}</p>
                    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 text-[11px] font-semibold text-slate-700 space-y-1">
                      <div className="flex justify-between">
                        <span>Local 8 Hr / 80 Km:</span>
                        <strong className="text-slate-950">₹{f.hourly8hr.toLocaleString('en-IN')}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Local 12 Hr / 120 Km:</span>
                        <strong className="text-slate-950">₹{f.hourly12hr.toLocaleString('en-IN')}</strong>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => openBooking({ mode: 'outstation', vehicleId: f.vehicleId })}
                    className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Book {f.name.split('(')[0].trim()}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. BUS & TEMPO RENTAL SERVICES */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-extrabold uppercase tracking-wider">
              Bus, Mini Bus &amp; Tempo Services
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
              Group Travel Solutions Built for Every Event
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {busServicesList.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.title}
                  className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-black text-slate-900">{srv.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{srv.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBooking({ mode: 'outstation', vehicleId: srv.vehicleId })}
                    className="inline-flex items-center gap-1 text-xs font-black text-amber-700 hover:text-amber-600 cursor-pointer"
                  >
                    Get Quote <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. POPULAR OUTSTATION & PILGRIMAGE TOUR CIRCUITS */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold uppercase tracking-wider mb-2">
                <Calendar className="w-3.5 h-3.5" />
                Popular Group Tour Circuits
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
                Tirupati, Srisailam, Sabarimala, Vizag, Goa &amp; Beyond
              </h2>
            </div>
            <Link
              to="/tour-packages"
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm inline-flex items-center gap-1.5"
            >
              Explore Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {popularGroupPackages.map((pkg) => (
              <div
                key={pkg.title}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-black uppercase">
                    {pkg.badge}
                  </span>
                  <h3 className="font-display text-base font-black text-slate-900">{pkg.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{pkg.details}</p>
                  <div className="text-[11px] font-bold text-slate-700 bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
                    {pkg.vehicles}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openBooking({ mode: 'outstation', vehicleId: 'force-urbania', notes: pkg.title })}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold text-xs cursor-pointer"
                >
                  Request Custom Quote
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 7. WHY CHOOSE US */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold uppercase tracking-wider">
              Why Travelers Choose Us
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
              The {BRAND.name} Coach Standard
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyChooseUs.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all space-y-3"
                >
                  <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 8A. BUS, MINI BUS & TEMPO SERVICE BANNERS (Zero Car Banners) */}
        <section className="space-y-8">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Official Coach &amp; Tempo Posters
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
              Luxury Buses, Sleeper Coaches, Mini Buses &amp; 16-Seater Tempo Highlights
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Tap any poster to enlarge and view details. Available 24/7 across Vijayawada, Guntur &amp; Amaravati.
            </p>
          </div>

          {renderPhotoGrid(busPosterGallery, 'h-60')}
        </section>

        {/* 8B. REAL INSIDE & OUTSIDE FLEET GALLERY (12 Full Uncropped Photos) */}
        <section className="space-y-8">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5" />
              Our Gallery • Real Coaches &amp; Cabins
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
              Inspect Force Urbania, SML Mini Bus &amp; 40-Seater Seater/Sleeper Interiors
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Full uncropped photographs of our actual coaches, pushback seats, red-carpet aisle &amp; sleeper cabins. Tap any photo to zoom.
            </p>
          </div>

          {renderPhotoGrid(realFleetPhotos, 'h-56')}
        </section>

        {/* 9. TESTIMONIALS & FAQ */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold uppercase tracking-wider mb-2">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                Group Guest Reviews
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
                Testimonials
              </h2>
            </div>

            <div className="space-y-4">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-display font-black text-slate-900 text-sm">{t.name}</div>
                      <div className="text-xs text-slate-500">{t.trip}</div>
                    </div>
                    <div className="flex gap-0.5 text-amber-500">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">“{t.quote}”</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200/80 text-slate-800 text-xs font-extrabold uppercase tracking-wider mb-2">
                Bus &amp; Tempo FAQ
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {busFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50"
                    >
                      <span className="font-display font-bold text-slate-900 text-sm">{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-amber-600' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. DIRECT CONTACT & BOOKING CTA BANNER */}
        <section className="bg-[#090d16] text-white rounded-3xl p-8 sm:p-10 border border-amber-500/30 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-black uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              {BRAND.headOffice.address}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black">
              Book Buses, Mini Buses &amp; Tempo Travellers with {BRAND.name}
            </h2>
            <p className="text-sm text-slate-300">
              Available 24/7 for Vijayawada, Guntur, Amaravati, Tenali &amp; Hyderabad group travel.
              Call <strong className="text-white">{BRAND.phoneDisplay}</strong> or chat on WhatsApp for
              an instant custom itinerary quotation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-6 py-3 rounded-xl bg-[#008a00] hover:bg-[#007500] text-white font-black text-sm inline-flex items-center gap-2 shadow-lg"
            >
              <Phone className="w-4 h-4 fill-white text-white" />
              <span>09393591444</span>
            </a>
            <a
              href={buildWhatsAppUrl(
                `Hello ${BRAND.name}, I want to enquire about Bus / Mini Bus / Force Urbania / Tempo Traveller booking.`
              )}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
            <button
              type="button"
              onClick={() => openBooking({ mode: 'outstation', vehicleId: 'force-urbania' })}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm cursor-pointer"
            >
              Book Online
            </button>
          </div>
        </section>
      </div>

      {/* Shared Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-950 rounded-3xl border border-amber-400/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-slate-900/90 hover:bg-amber-500 text-white hover:text-slate-950 border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-[60vh] sm:h-[70vh] bg-black flex items-center justify-center">
              <img
                src={lightbox.photos[lightbox.index].image}
                alt={lightbox.photos[lightbox.index].title}
                onError={(e) => {
                  const target = e.currentTarget;
                  const fb = lightbox.photos[lightbox.index].fallback;
                  if (target.src !== fb) target.src = fb;
                }}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    ...lightbox,
                    index: (lightbox.index - 1 + lightbox.photos.length) % lightbox.photos.length,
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
                  setLightbox({
                    ...lightbox,
                    index: (lightbox.index + 1) % lightbox.photos.length,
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
                  {lightbox.photos[lightbox.index].title}
                </div>
                {lightbox.photos[lightbox.index].caption && (
                  <div className="text-xs text-slate-300 mt-0.5">
                    {lightbox.photos[lightbox.index].caption}
                  </div>
                )}
              </div>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="px-4 py-2 rounded-xl bg-[#008a00] hover:bg-[#007500] text-white font-black text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <Phone className="w-4 h-4 fill-white text-white" />
                <span>Call 09393591444</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
