import React, { useState } from 'react';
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
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl, formatINR } from '../config/brand';
import { MEDIA } from '../assets/media';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const AboutUsPage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const [openFaq, setOpenFaq] = useState<number>(0);

  usePageSeo({
    title:
      'About Us | Amaravathi Car Travels — Vijayawada Car, Force Urbania, Tempo Traveller & Bus Rentals',
    description:
      'Learn about Amaravathi Car Travels in Vijayawada, Amaravati, Guntur & Hyderabad. Trusted 24/7 local & outstation car rentals, Force Urbania 12/16 seater, Tempo Traveller, 24 seater Mini Bus & 40 seater Luxury Bus service. Call +91 93935 91444.',
  });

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
      image: MEDIA.fleetUrbania,
    },
    {
      name: 'Innova Crysta & Sedans (4+1 to 7+1)',
      tag: 'Luxury & Family Cabs',
      desc: 'Swift Dzire, Toyota Etios, Maruti Ertiga, Toyota Innova & Innova Crysta for smooth highway & corporate rides.',
      rate: 'From ₹12/km',
      image: MEDIA.fleetCrysta,
    },
    {
      name: 'Tempo Traveller (12 to 17 Seater)',
      tag: 'Group Sightseeing',
      desc: 'Pushback Maharaja seats, ample overhead/rear luggage bays & dual AC — favorite for Tirupati & family yatras.',
      rate: '₹24/km',
      image: MEDIA.fleetTraveller,
    },
    {
      name: 'Mini Bus (20–26s) & 40-Seater Luxury Bus',
      tag: 'Mega Events & Tours',
      desc: 'SML AC Mini Buses & 40-seater luxury seater/sleeper coaches for marriage barat, college excursions & mass yatras.',
      rate: 'From ₹35/km',
      image: MEDIA.fleetBus40,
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

  const gallerySlots = [
    {
      title: 'Force Urbania Front Exterior',
      image: '/images/urbania-front.jpg',
      fallback: MEDIA.fleetUrbania,
      tag: 'Force Urbania VIP',
    },
    {
      title: 'Force Urbania Pushback Cabin',
      image: '/images/urbania-seats.jpg',
      fallback: MEDIA.fleetUrbania,
      tag: '16-Seater Interior',
    },
    {
      title: '40-Seater AC Luxury Coach',
      image: '/images/bus40-exterior.jpg',
      fallback: MEDIA.fleetBus40,
      tag: '40-Seater Tourist Bus',
    },
    {
      title: 'Luxury 2×2 Pushback Bus Cabin',
      image: '/images/bus40-interior.jpg',
      fallback: MEDIA.fleetBus40,
      tag: 'Pushback Seating',
    },
    {
      title: 'VIP Dual-AC Sleeper Coach',
      image: '/images/bus40-sleeper-gold.jpg',
      fallback: MEDIA.fleetBus40,
      tag: 'AC Sleeper Berths',
    },
    {
      title: 'SML AC Mini Bus (24 Seater)',
      image: MEDIA.fleetMinibus,
      fallback: '/images/fleet-minibus.jpg',
      tag: 'Mini Bus Coach',
    },
    {
      title: 'Toyota Innova Crysta (7+1)',
      image: MEDIA.fleetCrysta,
      fallback: '/images/fleet-crysta.jpg',
      tag: 'Executive SUV',
    },
    {
      title: '17-Seater Tempo Traveller',
      image: MEDIA.fleetTraveller,
      fallback: '/images/fleet-traveller.jpg',
      tag: 'Group Traveller',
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
              Force Urbania, Tempo Traveller &amp; Luxury Bus service headquartered at Benz Circle,
              Vijayawada. We deliver safe, comfortable, transparent journeys for families, pilgrims,
              weddings, schools &amp; corporate teams across South India.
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

          {/* Hero Visual Spotlight */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border-2 border-amber-400/40 bg-slate-950 shadow-2xl p-2">
              <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center">
                <img
                  src={BRAND.heroBg}
                  alt={`${BRAND.name} Vijayawada Fleet`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-3.5 bg-slate-900/95 rounded-b-2xl flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">
                    24/7 Dispatch Desk
                  </div>
                  <div className="text-sm font-black text-white">
                    {BRAND.headOffice.title}
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-black">
                  4.9 ★ Rated
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
        {/* 2. WELCOME / STORY SECTION + STATS STRIP */}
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
              luxury bus operators. Whether it is a solo airport drop, family Tirumala pilgrimage,
              corporate delegation, wedding baraat, or multi-city South India tour, we match your trip
              with immaculate AC vehicles and courteous local chauffeurs.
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

          {/* Split Section Right Side Showcase Image Frame */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-lg space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="h-44 rounded-2xl bg-slate-950 overflow-hidden flex items-center justify-center">
                  <img
                    src={MEDIA.fleetUrbania}
                    alt="Amaravathi Force Urbania VIP Coach"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="h-44 rounded-2xl bg-slate-950 overflow-hidden flex items-center justify-center">
                  <img
                    src={MEDIA.fleetCrysta}
                    alt="Amaravathi Toyota Innova Crysta"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="h-40 rounded-2xl bg-slate-950 overflow-hidden flex items-center justify-center">
                  <img
                    src={MEDIA.fleetMinibus}
                    alt="Amaravathi SML AC Mini Bus"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="h-40 rounded-2xl bg-slate-950 overflow-hidden flex items-center justify-center">
                  <img
                    src={MEDIA.fleetBus40}
                    alt="Amaravathi 40-Seater Luxury Coach"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <div className="text-center text-xs font-semibold text-slate-500 pt-1">
                Innova Crysta • Force Urbania 16-Seater • SML Mini Bus • 40-Seater AC Luxury Coach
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
                Vehicles for Solo Trips to 40+ Guest Coaches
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
                  <div className="relative h-48 bg-slate-950 flex items-center justify-center p-2">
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

        {/* 8. OUR GALLERY (Ready for Extra Custom Images) */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
                <Camera className="w-3.5 h-3.5" />
                Our Fleet &amp; Journey Gallery
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-slate-900">
                Inspect Our Vehicles &amp; Cabins
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {gallerySlots.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative h-56 bg-slate-950 flex items-center justify-center p-2">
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
                    className="w-full h-full object-contain"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-slate-950/90 text-amber-300 border border-amber-400/40 text-[10px] font-black uppercase">
                    {item.tag}
                  </span>
                </div>
                <div className="p-3.5 text-center font-display text-sm font-bold text-slate-900">
                  {item.title}
                </div>
              </div>
            ))}
          </div>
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
    </div>
  );
};
