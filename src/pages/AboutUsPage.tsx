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
  Car,
  Plane,
  Briefcase,
  Compass,
  Users,
  Star,
  ChevronDown,
  Camera,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Tag,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl, formatINR } from '../config/brand';
import { MEDIA } from '../assets/media';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

interface LightboxPhoto {
  title: string;
  image: string;
  fallback: string;
  tag: string;
  caption?: string;
}

export const AboutUsPage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [lightbox, setLightbox] = useState<{
    photos: LightboxPhoto[];
    index: number;
  } | null>(null);

  usePageSeo({
    title:
      'About Us | Amaravathi Car Travels — Vijayawada Car, Force Urbania, Tempo Traveller & Bus Rentals',
    description:
      'Learn about Amaravathi Car Travels in Vijayawada, Amaravati, Guntur & Hyderabad. Trusted 24/7 local & outstation car rentals, Force Urbania 12/16 seater, Tempo Traveller, 24 seater SML Mini Bus & 40 seater Luxury Bus service. Call +91 93935 91444.',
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

  const whyChooseUs = [
    {
      title: 'Quick & Easy Booking Process',
      desc: 'Hassle-free instant cab and coach reservation via call, WhatsApp, or online form with immediate confirmation and driver details.',
      icon: Clock,
    },
    {
      title: 'Transparent Pricing & Zero Hidden Charges',
      desc: 'Clear itemized quotations with zero advance deposit required for standard bookings. Toll gates, parking & driver allowances explained upfront.',
      icon: CheckCircle2,
    },
    {
      title: 'Well-Maintained Sanitized AC Fleet',
      desc: 'From 4-seater sedans & 7-seater Innova Crystas to 16-seater Force Urbania, Tempo Travellers, 24-seater Mini Buses & 40-seater Luxury Coaches.',
      icon: Sparkles,
    },
    {
      title: 'Expert Verified Highway Chauffeurs',
      desc: 'Uniformed, background-verified yellow-board drivers skilled across NH-65, NH-16, Tirumala & Srisailam ghat routes.',
      icon: ShieldCheck,
    },
    {
      title: '24/7 Availability & Live Flight Tracking',
      desc: 'Round-the-clock dispatch from Vijayawada, Guntur, Amaravati, Tenali & Hyderabad — including early morning VGA & RGIA airport pickups.',
      icon: Award,
    },
    {
      title: 'Doorstep Pickups & Custom Itineraries',
      desc: 'Dedicated pickup from home, hotel, railway station, or Secretariat with tailored route stops for your family or corporate schedule.',
      icon: MapPin,
    },
  ];

  const servicesList = [
    {
      title: 'Local Rentals & Sightseeing',
      desc: '4h/40km, 8h/80km & 12h/120km city packages for shopping, weddings, hospital visits, Amaravati Secretariat meetings & Vijayawada city sightseeing.',
      icon: Car,
      to: '/hourly-rentals',
    },
    {
      title: 'Outstation & Pilgrimage Tours',
      desc: 'Multi-day customized tours & one-way drops to Tirupati, Srisailam, Sabarimala, Bhadrachalam, Hyderabad, Bengaluru, Chennai, Vizag & Araku.',
      icon: Compass,
      to: '/tour-packages',
    },
    {
      title: 'Corporate & Wedding Transportation',
      desc: 'Executive cab booking for business meetings, conferences, IT team outings, college educational trips & grand wedding guest fleet logistics.',
      icon: Briefcase,
      to: '/fleet',
    },
    {
      title: '24/7 Airport Pickup & Drop',
      desc: 'Punctual cab & group transfers for Vijayawada Airport (Gannavaram VGA) and Hyderabad Shamshabad Airport (RGIA) with 60-min free wait.',
      icon: Plane,
      to: '/airport-cabs',
    },
  ];

  const fleetHighlights = [
    {
      name: 'Force Urbania VIP (12 & 16 Seater)',
      tag: 'VIP Luxury Coach',
      desc: 'Spacious standing cabin, individual jet-style AC vents, pushback seats & car-like air suspension comfort.',
      rate: '₹30/km',
      image: MEDIA.urbaniaFront,
    },
    {
      name: 'Force Tempo / VIP Interior (12–17 Seater)',
      tag: 'Pushback Group Comfort',
      desc: 'Plush ergonomic recliner seats with individual armrests, ample overhead luggage bays & chilled cabin AC.',
      rate: '₹24/km',
      image: MEDIA.urbaniaSeats,
    },
    {
      name: 'SML AC Mini Bus (20–26 Seater)',
      tag: 'Red-Carpet Luxury Cabin',
      desc: 'Brand-new SML luxury mini bus with red-carpet aisle, fresh 2×2 wrapped recliner seats & full roof AC.',
      rate: '₹35/km',
      image: MEDIA.minibusInterior,
    },
    {
      name: '40-Seater AC Seater & Sleeper Bus',
      tag: 'Mega Events & Yatras',
      desc: 'Volvo-style 40-seater AC tourist coach, 2×2 luxury leather pushback interior & VIP dual-AC sleeper beds.',
      rate: '₹48/km',
      image: MEDIA.bus40Exterior,
    },
  ];

  const popularPackages = [
    {
      title: 'Vijayawada / Guntur ⇄ Hyderabad One-Way',
      duration: '5–6 Hrs Highway',
      price: 4999,
      highlights: 'Direct Express NH-65 One-Way Drop & RGIA Shamshabad Connectivity',
    },
    {
      title: 'Tirupati & Tirumala Darshan Package',
      duration: '2 Days / 1 Night',
      price: 9800,
      highlights: 'Expert Ghat Drivers • Kapila Theertham & Padmavathi Temple Covered',
    },
    {
      title: 'Srisailam Mallikarjuna Temple Tour',
      duration: '1 or 2 Days',
      price: 5800,
      highlights: 'Nallamala Forest • Sakshi Ganapati • Srisailam Dam Darshan',
    },
    {
      title: 'Vizag, Araku Valley & Sabarimala Custom Tours',
      duration: '3–6 Days Custom',
      price: 11500,
      highlights: 'Custom Force Urbania, Tempo Traveller & 40-Seater Luxury Coach Packages',
    },
  ];

  // 5 Uploaded One-Way Offer Posters (Rs. 4,999/-)
  const offerBanners: LightboxPhoto[] = MEDIA.banners.slice(0, 5).map((b) => ({
    title: b.title,
    image: b.image,
    fallback: b.fallbackUrl,
    tag: b.badge,
    caption: b.subtitle,
  }));

  // 10 Newly Uploaded Fleet, Tempo Traveller, Mini Bus & Route Posters
  const servicePosters: LightboxPhoto[] = MEDIA.aboutPosters.map((p) => ({
    title: p.title,
    image: p.image,
    fallback: p.fallbackUrl,
    tag: p.tag,
    caption: p.caption,
  }));

  // All 10 Uploaded Real Tempo / Urbania, SML Mini Bus & 40-Seater Luxury / Sleeper Bus Photos
  const fleetGalleryPhotos: LightboxPhoto[] = [
    {
      title: 'Force Urbania VIP Exterior',
      image: MEDIA.urbaniaFront,
      fallback: '/images/urbania-front.jpg',
      tag: 'Tempo / Urbania',
      caption: 'Brand-new Force Urbania front view ready for VIP weddings & outstation tours.',
    },
    {
      title: 'Force Urbania Pushback Seats',
      image: MEDIA.urbaniaSeats,
      fallback: '/images/urbania-seats.jpg',
      tag: 'Recliner Seats',
      caption: 'Wide contoured pushback seats with individual armrests & curtains.',
    },
    {
      title: 'Force Urbania Full Cabin Interior',
      image: MEDIA.urbaniaCabin,
      fallback: '/images/urbania-cabin.jpg',
      tag: '16-Seater Cabin',
      caption: 'Full-length high-roof cabin with overhead baggage racks & dual AC.',
    },
    {
      title: 'SML AC Mini Bus Exterior',
      image: MEDIA.fleetMinibus,
      fallback: '/images/fleet-minibus.jpg',
      tag: 'Mini Bus',
      caption: '20 to 26-seater SML AC coach ideal for weddings, colleges & corporate outings.',
    },
    {
      title: 'SML Mini Bus Luxury Interior',
      image: MEDIA.minibusInterior,
      fallback: '/images/minibus-interior.jpg',
      tag: 'Red-Carpet Cabin',
      caption: 'Fresh wrapped 2×2 pushback seating, red-carpet aisle & overhead AC vents.',
    },
    {
      title: '40-Seater AC Luxury Bus Exterior',
      image: MEDIA.bus40Exterior,
      fallback: '/images/bus40-exterior.jpg',
      tag: '40-Seater Coach',
      caption: 'Full-size Volvo-style 40+2 seater luxury AC coach for mega tours & yatras.',
    },
    {
      title: '2×2 Luxury Pushback Coach Interior',
      image: MEDIA.bus40MercedesInterior,
      fallback: '/images/bus40-mercedes-interior.jpg',
      tag: 'Luxury Seating',
      caption: 'Premium leather-finished 2×2 recliner seats with LED aisle lighting & AC.',
    },
    {
      title: 'Curtained 2×2 Pushback Cabin',
      image: MEDIA.bus40Interior,
      fallback: '/images/bus40-interior.jpg',
      tag: '40-Seater Cabin',
      caption: 'Clean white headrest covers, spacious aisle, LED roof lighting & privacy curtains.',
    },
    {
      title: 'AC Luxury Sleeper Berths',
      image: MEDIA.bus40SleeperWhite,
      fallback: '/images/bus40-sleeper-white.jpg',
      tag: 'Sleeper Bus',
      caption: 'Crisp white bedsheets, soft pillows & smooth overnight sleeper cabins.',
    },
    {
      title: 'VIP Dual-AC Sleeper Cabins',
      image: MEDIA.bus40SleeperGold,
      fallback: '/images/bus40-sleeper-gold.jpg',
      tag: 'VIP Sleeper',
      caption: 'Quilted gold-beige luxury berths with personal AC louvers & reading lamps.',
    },
  ];

  const testimonials = [
    {
      name: 'Ramesh Babu K.',
      city: 'Vijayawada to Tirupati',
      quote:
        'Booked a brand-new Force Urbania 16-seater for our family Tirumala pilgrimage. Spotless AC cabin, very polite driver, and exact transparent billing with zero hidden surprises.',
    },
    {
      name: 'Srinivas Rao P.',
      city: 'Hyderabad ⇄ Guntur',
      quote:
        'We regularly use Amaravathi Car Travels for Shamshabad airport pickups and corporate guest travel. Punctual even at 4:00 AM and Innova Crysta vehicles are top notch.',
    },
    {
      name: 'Lakshmi Narayana M.',
      city: 'Wedding Event (Vijayawada)',
      quote:
        'Hired a 40-seater luxury bus and SML mini bus for our daughter’s wedding guests. Timely arrival at Benz Circle, clean white headrests, and super smooth coordination.',
    },
  ];

  const aboutFaqs = [
    {
      q: 'What services does Amaravathi Car Travels offer?',
      a: 'We provide 24/7 rentals for local city travel, outstation one-way & round-trip cabs, corporate transportation, Vijayawada (VGA) & Hyderabad Shamshabad (RGIA) airport transfers, wedding guest buses, educational tours, and Tirupati / Srisailam pilgrimage packages.',
    },
    {
      q: 'Are vehicles available for both local and outstation trips?',
      a: 'Yes! We serve local 4h/8h/12h hourly rentals inside Vijayawada, Guntur, Amaravati, Tenali & Eluru as well as long-distance interstate trips across Andhra Pradesh, Telangana, Karnataka, Tamil Nadu & Kerala.',
    },
    {
      q: 'Do all vehicle rentals include an experienced driver?',
      a: 'Yes, every car, Force Urbania, Tempo Traveller, Mini Bus & 40-Seater Luxury Coach is chauffeur-driven by a licensed, police-verified highway specialist.',
    },
    {
      q: 'How can I get a custom quote or book a vehicle?',
      a: `Simply call or WhatsApp our 24/7 helpline at ${BRAND.phoneDisplay} (09393591444), or click Book Now on this page with your travel dates, pickup point & passenger count.`,
    },
  ];

  const renderPhotoGrid = (photos: LightboxPhoto[], heightClass = 'h-56') => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {photos.map((item, idx) => (
        <div
          key={item.title}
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
      {/* 1. HERO / PAGE BANNER */}
      <section className="relative bg-[#090d16] text-white py-14 sm:py-20 border-b border-amber-500/20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.14),transparent_55%)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-black uppercase tracking-widest">
              <Award className="w-3.5 h-3.5" />
              About {BRAND.name} • Since {BRAND.foundedYear}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Your Trusted Travel Partner in{' '}
              <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
                Vijayawada, Amaravati &amp; Guntur
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              <strong className="text-white">{BRAND.name}</strong> is a premier chauffeur-driven cab,
              Force Urbania, Tempo Traveller, Mini Bus &amp; 40-Seater Luxury Bus service headquartered
              at Benz Circle, Vijayawada. We deliver safe, comfortable, transparent journeys for
              families, pilgrims, weddings, schools &amp; corporate teams across South India.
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
                  `Hello ${BRAND.name}! I checked your About Us page and would like to enquire about booking a vehicle.`
                )}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm inline-flex items-center gap-2 shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>
              <button
                type="button"
                onClick={() => openBooking({ mode: 'outstation' })}
                className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm inline-flex items-center gap-1.5 shadow-lg transition-all cursor-pointer"
              >
                <span>Get Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Hero Visual Spotlight (Multi-Coach Fleet Banner) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border-2 border-amber-400/50 bg-slate-950 shadow-2xl p-2">
              <div
                onClick={() => setLightbox({ photos: servicePosters, index: 0 })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightbox({ photos: servicePosters, index: 0 });
                  }
                }}
                className="relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center cursor-pointer group"
              >
                <img
                  src={servicePosters[0].image}
                  alt={servicePosters[0].title}
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== servicePosters[0].fallback) {
                      target.src = servicePosters[0].fallback;
                    }
                  }}
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-slate-950/80 text-white border border-white/20 flex items-center justify-center">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
              <div className="p-3.5 bg-slate-900/95 rounded-b-2xl flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">
                    All-India Tourist Permit Fleet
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
        {/* 2. WELCOME / STORY SECTION + REAL 4-IMAGE COLLAGE */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold uppercase tracking-wider">
              Welcome to {BRAND.name}
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Comfort, Safety &amp; Honest Pricing on Every Mile
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Founded in {BRAND.foundedYear} in Vijayawada, <strong className="text-slate-900">{BRAND.name}</strong> has
              grown into one of Andhra Pradesh’s most dependable car, Force Urbania, Tempo Traveller, and
              luxury seater/sleeper bus operators. Whether it is a solo airport drop, family Tirumala
              pilgrimage, corporate delegation, wedding baraat, or multi-city South India tour, we match
              your trip with immaculate AC vehicles and courteous local chauffeurs.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Every quotation is shared cleanly before departure — covering per-km rates or fixed package
              pricing, driver allowance, tolls &amp; interstate permits — with zero hidden charges and zero
              advance deposit on standard bookings.
            </p>

            {/* 4 Key Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
              {[
                { value: BRAND.yearsExperience, label: 'Years Experience' },
                { value: BRAND.happyTravelers, label: 'Happy Travelers' },
                { value: BRAND.verifiedCars, label: 'AC Vehicles' },
                { value: '24/7', label: 'Customer Support' },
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

          {/* Split Section Right Side 4 Real Uploaded Photos Collage */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-lg space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { img: MEDIA.aboutAllBuses, alt: 'Amaravathi Multi-Bus Luxury Fleet' },
                  { img: MEDIA.aboutTempo16, alt: '16-Seater Tempo Traveller Amaravati' },
                  { img: MEDIA.urbaniaFront, alt: 'Force Urbania VIP Exterior' },
                  { img: MEDIA.minibusInterior, alt: 'SML Mini Bus Luxury Interior' },
                ].map((c) => (
                  <div
                    key={c.alt}
                    className="h-44 rounded-2xl bg-slate-950 overflow-hidden flex items-center justify-center p-1"
                  >
                    <img
                      src={c.img}
                      alt={c.alt}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ))}
              </div>
              <div className="text-center text-xs font-semibold text-slate-500 pt-1">
                Force Urbania VIP • SML AC Mini Bus • 40-Seater AC Luxury Coach • 2×2 Pushback Interior
              </div>
            </div>
          </div>
        </section>

        {/* 2.5 ONE-WAY SPECIAL OFFER POSTERS (5 Uploaded Banners) */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold uppercase tracking-wider">
                <Tag className="w-3.5 h-3.5 text-amber-600" />
                One-Way Corridor Specials • ₹4,999/-
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
                Vijayawada ⇄ Hyderabad &amp; Guntur ⇄ Hyderabad Offers
              </h2>
            </div>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-4 py-2.5 rounded-xl bg-[#008a00] hover:bg-[#007500] text-white font-black text-xs sm:text-sm inline-flex items-center gap-2 shadow"
            >
              <Phone className="w-4 h-4 fill-white text-white" />
              <span>Book Offer: 09393591444</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {offerBanners.map((banner, idx) => (
              <div
                key={banner.title}
                onClick={() => setLightbox({ photos: offerBanners, index: idx })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightbox({ photos: offerBanners, index: idx });
                  }
                }}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col"
              >
                <div className="relative h-52 sm:h-56 bg-slate-950 flex items-center justify-center p-1.5">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== banner.fallback) {
                        target.src = banner.fallback;
                      }
                    }}
                    className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-slate-950/80 text-white group-hover:bg-amber-500 group-hover:text-slate-950 border border-white/20 flex items-center justify-center transition-colors">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
                <div className="p-4 flex items-center justify-between gap-2 border-t border-slate-100">
                  <div className="min-w-0">
                    <div className="font-display text-sm font-black text-slate-900 truncate">
                      {banner.title}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate mt-0.5">
                      {banner.caption}
                    </div>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black uppercase">
                    {banner.tag}
                  </span>
                </div>
              </div>
            ))}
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
              To become the most trusted and preferred car, VIP van &amp; luxury bus travel partner across
              Vijayawada, Amaravati, Guntur, and Hyderabad — recognized for dependable dispatch, spotless
              vehicles, courteous chauffeurs, and warm hospitality on every journey.
            </p>
            <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-amber-800">
              <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200">
                100% Punctuality
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200">
                Safe Family Travel
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200">
                GST Corporate Ready
              </span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-700 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="font-display text-2xl font-black text-slate-900">Our Mission</h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {[
                'Provide comfortable, reasonably priced transportation from 4-seater cabs to 40+ seater coaches.',
                'Maintain spotless, sanitized AC interiors with strict preventive vehicle servicing.',
                'Deliver coordinated doorstep pickups through clear communication and structured itineraries.',
                'Offer 100% transparent quotations explaining tolls, parking, and driver allowances upfront.',
                'Continuously elevate travel comfort through active customer feedback.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. WHY CHOOSE US */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold uppercase tracking-wider">
              Why Travelers Choose Us
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
              The {BRAND.name} Promise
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

        {/* 5. OUR SERVICES */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-extrabold uppercase tracking-wider">
              Complete Travel Solutions
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
              Services Built for Every Occasion
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {servicesList.map((srv) => {
              const Icon = srv.icon;
              return (
                <Link
                  key={srv.title}
                  to={srv.to}
                  className="group bg-white rounded-3xl p-6 border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-black text-slate-900 group-hover:text-amber-700 transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{srv.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-black text-amber-700 group-hover:translate-x-1 transition-transform">
                    Explore Service <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 6. FLEET LINEUP SHOWCASE */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold uppercase tracking-wider mb-2">
                <Users className="w-3.5 h-3.5" />
                Versatile AC Fleet
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
                Tempo, Urbania, Mini Bus &amp; 40-Seater Luxury Coaches
              </h2>
            </div>
            <Link
              to="/fleet"
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
            >
              View Full Fleet <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {fleetHighlights.map((f) => (
              <div
                key={f.name}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 bg-slate-950 flex items-center justify-center p-2">
                    <img
                      src={f.image}
                      alt={f.name}
                      className="w-full h-full object-contain"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-slate-900 text-[10px] font-black uppercase">
                      {f.tag}
                    </span>
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-xs font-black">
                      {f.rate}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="font-display text-base font-black text-slate-900">{f.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => openBooking({ mode: 'outstation', notes: `Enquiry for ${f.name}` })}
                    className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Enquire / Book</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. POPULAR PACKAGES */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold uppercase tracking-wider mb-2">
                Popular Packages
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
                Top Tour &amp; Highway Packages
              </h2>
            </div>
            <Link
              to="/tour-packages"
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm inline-flex items-center gap-1.5"
            >
              All Tour Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {popularPackages.map((pkg) => (
              <div
                key={pkg.title}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-black uppercase">
                    {pkg.duration}
                  </span>
                  <h3 className="font-display text-base font-black text-slate-900">{pkg.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{pkg.highlights}</p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-bold uppercase text-slate-400">Starting</div>
                    <div className="font-display text-xl font-black text-amber-600">
                      {formatINR(pkg.price)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBooking({ mode: 'outstation', notes: pkg.title })}
                    className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. COMPLETE TEMPO, URBANIA, MINI BUS & LUXURY BUS GALLERY (All 10 Real Photos) */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
                <Camera className="w-3.5 h-3.5" />
                Real Fleet &amp; Bus Photo Gallery
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
                Tempo Traveller, SML Mini Bus &amp; 40-Seater Luxury Coaches
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Tap any photo below to zoom in and inspect our Force Urbania, SML AC Mini Bus &amp; 40-Seater Seater/Sleeper Bus cabins.
              </p>
            </div>
          </div>

          {renderPhotoGrid(fleetGalleryPhotos, 'h-56')}
        </section>

        {/* 8B. SERVICE BROCHURES, TEMPO TRAVELLER & BUS SHOWCASE POSTERS */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                Fleet Banners, Tempo &amp; Route Posters
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
                Buses, 16-Seater Tempo Traveller &amp; Highway Tariffs
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Explore our official {BRAND.name} coach posters, school &amp; college tour flyers, and Vijayawada / Guntur ↔ Hyderabad quick-reference posters. Tap any poster to enlarge.
              </p>
            </div>
          </div>

          {renderPhotoGrid(servicePosters, 'h-60')}
        </section>

        {/* 9. TESTIMONIALS & FAQ */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Customer Testimonials */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold uppercase tracking-wider mb-2">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                Passenger Testimonials
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
                What Our Guests Say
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
                      <div className="text-xs text-slate-500">{t.city}</div>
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

          {/* FAQ Section */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200/80 text-slate-800 text-xs font-extrabold uppercase tracking-wider mb-2">
                Quick Answers
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {aboutFaqs.map((faq, idx) => {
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
              Ready to Book with {BRAND.name}?
            </h2>
            <p className="text-sm text-slate-300">
              Available 24/7 across Vijayawada, Amaravati, Guntur, Tenali, Eluru, Machilipatnam &amp;
              Hyderabad. Call <strong className="text-white">{BRAND.phoneDisplay}</strong> or message
              on WhatsApp for instant cab &amp; luxury coach confirmation.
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
                `Hello ${BRAND.name}, I would like to enquire about booking a cab/coach.`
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
              onClick={() => openBooking({ mode: 'outstation' })}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm cursor-pointer"
            >
              Book Online
            </button>
          </div>
        </section>
      </div>

      {/* Fullscreen Lightbox Modal */}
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
