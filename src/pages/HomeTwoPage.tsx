import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CarFront,
  ChevronDown,
  Clock,
  IndianRupee,
  MapPin,
  Phone,
  Route as RouteIcon,
  Snowflake,
  Star,
  UserCheck,
  Users,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl, formatINR } from '../config/brand';
import { FLEET, VehicleCategory } from '../data/fleet';
import { MEDIA } from '../assets/media';
import {
  HomeTwoFooter,
  HomeTwoHeader,
  HomeTwoMobileBar,
} from '../components/HomeTwoChrome';
import { LocationInput } from '../components/LocationInput';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

interface HomeTwoRouteCard {
  slug: string;
  from: string;
  to: string;
  landmarkNote: string;
  distanceLabel: string;
  durationLabel: string;
  startingFare: number;
  image: string;
  isBannerPoster?: boolean;
  objectFit?: 'cover' | 'contain';
}

const HOME_TWO_ROUTES: HomeTwoRouteCard[] = [
  {
    slug: 'vijayawada-to-hyderabad',
    from: 'Vijayawada',
    to: 'Hyderabad',
    landmarkNote: 'Prakasam Barrage | NH-65 Express',
    distanceLabel: '~275 km',
    durationLabel: '5 – 6 hours',
    startingFare: 4999,
    image: MEDIA.routeVjaHydOneway,
    isBannerPoster: true,
  },
  {
    slug: 'hyderabad-to-vijayawada',
    from: 'Hyderabad',
    to: 'Vijayawada',
    landmarkNote: 'Shamshabad RGIA | Amaravati Corridor',
    distanceLabel: '~275 km',
    durationLabel: '5 – 6 hours',
    startingFare: 4999,
    image: MEDIA.promoHydVja4999,
    isBannerPoster: true,
  },
  {
    slug: 'hyderabad-to-guntur',
    from: 'Hyderabad',
    to: 'Guntur',
    landmarkNote: 'Charminar | Amaravati & Guntur Corridor',
    distanceLabel: '~295 km',
    durationLabel: '5 – 6 hours',
    startingFare: 4999,
    image: MEDIA.routeHydGnt,
    isBannerPoster: true,
  },
  {
    slug: 'guntur-to-hyderabad',
    from: 'Guntur',
    to: 'Hyderabad',
    landmarkNote: 'Guntur City | Piduguralla & NH-65',
    distanceLabel: '~295 km',
    durationLabel: '5 – 6 hours',
    startingFare: 4999,
    image: MEDIA.routeGntHyd,
    isBannerPoster: true,
  },
  {
    slug: 'vijayawada-to-hyderabad-airport',
    from: 'Vijayawada',
    to: 'Hyderabad Airport',
    landmarkNote: 'Direct RGIA Shamshabad Airport Transfer',
    distanceLabel: '~290 km',
    durationLabel: '5 – 6 hours',
    startingFare: 5000,
    image: MEDIA.routeVjaHydAirport,
    isBannerPoster: true,
  },
  {
    slug: 'hyderabad-airport-to-vijayawada',
    from: 'Hyderabad Airport',
    to: 'Vijayawada',
    landmarkNote: '24/7 RGIA Arrivals to Vijayawada',
    distanceLabel: '~290 km',
    durationLabel: '5 – 6 hours',
    startingFare: 5000,
    image: MEDIA.routeHydAirportVja,
    isBannerPoster: true,
  },
  {
    slug: 'tenali-to-hyderabad',
    from: 'Tenali',
    to: 'Hyderabad',
    landmarkNote: 'Tenali | Guntur & NH-65 Express',
    distanceLabel: '~310 km',
    durationLabel: '6 hours',
    startingFare: 6200,
    image: MEDIA.routeTenaliHyd,
    isBannerPoster: true,
  },
  {
    slug: 'hyderabad-to-eluru',
    from: 'Hyderabad',
    to: 'Eluru',
    landmarkNote: 'Charminar | Dwaraka Tirumala & Eluru',
    distanceLabel: '~340 km',
    durationLabel: '6 – 7 hours',
    startingFare: 6800,
    image: MEDIA.routeHydEluru,
    isBannerPoster: true,
  },
  {
    slug: 'hyderabad-to-rajahmundry',
    from: 'Hyderabad',
    to: 'Rajahmundry',
    landmarkNote: 'Godavari Bridge | NH-16 Coastal Corridor',
    distanceLabel: '~415 km',
    durationLabel: '7 – 8 hours',
    startingFare: 8300,
    image: MEDIA.routeHydRajahmundry,
    isBannerPoster: true,
  },
  {
    slug: 'hyderabad-to-bengaluru',
    from: 'Hyderabad',
    to: 'Bengaluru',
    landmarkNote: 'NH-44 Interstate Highway Express',
    distanceLabel: '~575 km',
    durationLabel: '9 – 10 hours',
    startingFare: 11500,
    image: MEDIA.routeHydBengaluru,
    isBannerPoster: true,
  },
  {
    slug: 'vijayawada-to-tirupati',
    from: 'Vijayawada',
    to: 'Tirupati & Tirumala',
    landmarkNote: 'Tirumala Ghat | Sri Padmavathi Temple',
    distanceLabel: '~410 km',
    durationLabel: '7 – 8 hours',
    startingFare: 8700,
    image: MEDIA.routeVjaTirupati,
    isBannerPoster: true,
  },
  {
    slug: 'vijayawada-to-srisailam',
    from: 'Vijayawada',
    to: 'Srisailam',
    landmarkNote: 'Mallikarjuna Temple | Nallamala Ghat',
    distanceLabel: '~245 km',
    durationLabel: '5 – 6 hours',
    startingFare: 5200,
    image: MEDIA.routeVjaSrisailam,
    isBannerPoster: true,
  },
  {
    slug: 'hyderabad-to-srisailam',
    from: 'Hyderabad',
    to: 'Srisailam',
    landmarkNote: 'Nallamala Forest & Srisailam Dam Route',
    distanceLabel: '~215 km',
    durationLabel: '4 – 5 hours',
    startingFare: 4500,
    image: MEDIA.routeHydSrisailam,
    isBannerPoster: true,
    objectFit: 'contain',
  },
  {
    slug: 'vijayawada-to-vizag',
    from: 'Vijayawada',
    to: 'Vizag',
    landmarkNote: 'RK Beach | NH-16 Coastal Express',
    distanceLabel: '~350 km',
    durationLabel: '6 – 7 hours',
    startingFare: 7500,
    image: MEDIA.destVizag,
    isBannerPoster: false,
  },
  {
    slug: 'vijayawada-to-chennai',
    from: 'Vijayawada',
    to: 'Chennai',
    landmarkNote: 'NH-16 Grand Trunk | Airport & Medical',
    distanceLabel: '~455 km',
    durationLabel: '8 hours',
    startingFare: 9600,
    image: MEDIA.fleetSedan,
    isBannerPoster: false,
  },
];

const HOME_TWO_REVIEWS = [
  {
    initial: 'U',
    name: 'Ujwala',
    quote: '"Very good service, felt comfortable throughout our Vijayawada to Hyderabad trip."',
  },
  {
    initial: 'R',
    name: 'Ramesh Babu',
    quote: '"Punctual early morning pickup near Benz Circle for Gannavaram Airport. Neat Innova Crysta and polite driver."',
  },
  {
    initial: 'S',
    name: 'Srinivas Rao',
    quote: '"Booked Force Urbania for our family Tirupati darshan. Clean AC cabin, transparent pricing, zero hidden charges."',
  },
];

const HOME_TWO_FAQS = [
  {
    q: 'How long does Vijayawada to Hyderabad take by car?',
    a: 'The journey is about 275 km on NH65 via Kodad and Suryapet and usually takes 5 to 6 hours with a short breakfast or tea stop.',
  },
  {
    q: 'Where do you pick up from?',
    a: `We offer 24/7 doorstep pickups across Vijayawada (Benz Circle, Kanuru, Patamata, Governorpet), Gannavaram Airport (VGA), Amaravati, Mangalagiri, Guntur, Tenali, and Hyderabad / Shamshabad Airport (RGIA).`,
  },
  {
    q: 'What are the fixed fares for Vijayawada or Guntur to Hyderabad?',
    a: 'Fixed one-way corridor rates are Sedan ₹5,000 (promotional drops starting ₹4,999), Ertiga SUV ₹6,000, Toyota Innova ₹8,000, and Innova Crysta ₹8,500. FASTag tolls & state border tax are at actuals.',
  },
  {
    q: 'Do you provide local hourly car packages in Vijayawada?',
    a: 'Yes — choose from 4 Hrs / 40 Km, 6 Hrs / 60 Km, 8 Hrs / 80 Km, 10 Hrs / 100 Km, and 12 Hrs / 120 Km packages for city errands, weddings, office meetings, and local temple visits.',
  },
  {
    q: 'Are Force Urbania, Tempo Traveller and Mini Buses available?',
    a: 'Yes. We operate 12 & 16 Seater Force Urbania VIP Coaches, 12 & 17 Seater Tempo Travellers, 20–26 Seater SML Mini Buses, and 40-Seater Luxury Tourist Buses for group tours and weddings.',
  },
  {
    q: 'How is a booking confirmed?',
    a: `Submit the form or message us on WhatsApp at ${BRAND.phoneDisplay}. Our Benz Circle operations desk replies immediately with availability, final fare breakdown, and driver details.`,
  },
];

const LOCAL_PACKAGES = [
  '4 Hours / 40 Km Local Package',
  '6 Hours / 60 Km Local Package',
  '8 Hours / 80 Km Local Package',
  '10 Hours / 100 Km Local Package',
  '12 Hours / 120 Km Local Package',
];

const VEHICLE_BADGE_MAP: Record<string, string> = {
  'swift-dzire': 'SEDAN',
  'toyota-etios': 'SEDAN',
  'maruti-ertiga': 'SUV',
  'toyota-innova': 'SUV',
  'innova-crysta': 'LUXURY SUV',
  'tempo-traveller': 'TEMPO COACH',
  'force-urbania': 'VIP COACH',
  'mini-bus': 'MINI BUS',
  'luxury-bus-40': 'LUXURY BUS',
};

interface HomeTwoContentConfig {
  seoTitle: string;
  seoDescription: string;
  badge: string;
  h1: string;
  subtitle: string;
  guideTitle: string;
  guideIntro1: string;
  guideIntro2: string;
  oneWayText: string;
  faresHeading: string;
}

const HOME_TWO_CONTENT: HomeTwoContentConfig = {
  seoTitle:
    'Vijayawada to Hyderabad Cabs | Amaravathi Car Travels — Car Rentals & Outstation Cabs',
  seoDescription:
    'Vijayawada to Hyderabad Cabs — Comfortable, affordable cars, Force Urbania, Tempo Travellers & buses with experienced drivers from Vijayawada & Guntur. One way, round trip, local & tour packages. Call +91 93935 91444.',
  badge: 'Benz Circle, Vijayawada',
  h1: 'Vijayawada to Hyderabad Cabs',
  subtitle:
    'Comfortable, affordable cars with experienced drivers from Vijayawada. One way, round trip, local and tour packages.',
  guideTitle: 'About the Vijayawada to Hyderabad trip',
  guideIntro1:
    'Book a private cab from Vijayawada to Hyderabad (or Hyderabad to Vijayawada) with doorstep pickup anywhere in Vijayawada – Benz Circle, Kanuru, Patamata, Governorpet, Gannavaram, Mangalagiri and more – and drop at your address in Hyderabad (including Kukatpally, KPHB, Miyapur, Ameerpet, LB Nagar and Shamshabad Airport).',
  guideIntro2:
    'The journey is about 275 km on NH65 via Kodad and Suryapet and usually takes 5 to 6 hours with a short breakfast or tea stop. It is a smooth highway drive, so a sedan works well for up to 4 people, while Ertiga or Innova Crysta is better for families with luggage.',
  oneWayText:
    'Choose one way if you only need a drop in Hyderabad or Vijayawada. For a round trip, the car can wait while you finish work, visit Kanaka Durga temple or attend a function, and bring you back safely.',
  faresHeading: 'Vehicles & fares: Vijayawada to Hyderabad',
};

export const HomeTwoPage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const cfg = HOME_TWO_CONTENT;

  usePageSeo({
    title: cfg.seoTitle,
    description: cfg.seoDescription,
  });

  const [tripType, setTripType] = useState<'oneway' | 'roundtrip' | 'local'>('oneway');
  const [pickup, setPickup] = useState('Vijayawada');
  const [drop, setDrop] = useState('');
  const [localPackage, setLocalPackage] = useState(LOCAL_PACKAGES[2]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [passengers, setPassengers] = useState('4');
  const [vehicleId, setVehicleId] = useState('any');
  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');

  const [vehicleTab, setVehicleTab] = useState<'all' | 'cars' | 'coaches'>('all');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');

  const filteredVehicles = FLEET.filter((v) => {
    if (vehicleTab === 'cars') return v.category !== 'traveller';
    if (vehicleTab === 'coaches') return v.category === 'traveller';
    return true;
  });

  const scrollToBooking = () => {
    const el = document.getElementById('book-ride-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRideSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const chosenCar = FLEET.find((v) => v.id === vehicleId);
    const vehicleLabel = chosenCar
      ? `${chosenCar.name} (${chosenCar.seating}) — ₹${chosenCar.outstationRatePerKm}/km`
      : 'Any suitable vehicle';
    const tripModeLabel =
      tripType === 'oneway' ? 'One Way' : tripType === 'roundtrip' ? 'Round Trip' : 'Local Hourly';
    const dropDestination =
      tripType === 'local' ? localPackage : drop.trim() || 'Hyderabad / Outstation';

    const lines = [
      `*New Ride Enquiry — ${BRAND.name}*`,
      `• Trip Type: ${tripModeLabel}`,
      `• Pickup Location: ${pickup || 'Vijayawada'}`,
      `• ${tripType === 'local' ? 'Package' : 'Drop Location'}: ${dropDestination}`,
      date ? `• Journey Date: ${date}` : null,
      time ? `• Journey Time: ${time}` : null,
      `• Passengers: ${passengers}`,
      `• Preferred Vehicle: ${vehicleLabel}`,
      customerName.trim() ? `• Name: ${customerName.trim()}` : null,
      `• Mobile Number: ${mobile.trim() || 'Callback requested'}`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(lines), '_blank', 'noopener,noreferrer');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `*Quick Contact Message — ${BRAND.name}*`,
      contactName.trim() ? `• Name: ${contactName.trim()}` : null,
      `• Mobile: ${contactPhone.trim()}`,
      contactEmail.trim() ? `• Email: ${contactEmail.trim()}` : null,
      contactMsg.trim() ? `• Message: ${contactMsg.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="home-two-theme min-h-screen bg-white text-[#08172E] pb-16 lg:pb-0">
      <HomeTwoHeader variant="dark" onBookClick={scrollToBooking} />

      {/* 2. HERO + FLOATING BOOKING CARD */}
      <section className="relative bg-gradient-to-b from-[#081529] via-[#0B1C38] to-[#081529] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F36F21]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-7 pb-12 sm:pt-12 sm:pb-16 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start">
          {/* Left Hero Headline & CTAs */}
          <div className="lg:col-span-6 space-y-6 lg:pt-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-[14px] font-medium text-white/95">
              <MapPin className="w-4 h-4 text-[#F36F21]" />
              <span>{cfg.badge}</span>
            </div>

            <h1 className="text-[38px] sm:text-[48px] lg:text-[56px] font-extrabold text-white leading-[1.08] tracking-[-0.025em]">
              {cfg.h1}
            </h1>

            <p className="text-[18px] sm:text-[19px] text-slate-300 font-normal leading-[1.6] max-w-xl">
              {cfg.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={scrollToBooking}
                className="px-6 py-3.5 rounded-xl bg-[#F36F21] hover:bg-[#e16015] text-white font-bold text-[16px] inline-flex items-center gap-2 shadow-lg shadow-orange-600/20 cursor-pointer transition-colors"
              >
                <span>Book Your Car</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="px-6 py-3.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/15 text-white font-bold text-[16px] inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-white" />
                <span>Call Now</span>
              </a>

              <a
                href={buildWhatsAppUrl(
                  `Hello ${BRAND.name}, I would like to book a cab in Vijayawada.`
                )}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#22B14C] hover:bg-[#1c9c41] text-white font-bold text-[16px] inline-flex items-center gap-2 shadow-md transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right / Below White Booking Form Card */}
          <div id="book-ride-form" className="lg:col-span-6 mt-9 lg:mt-0 scroll-mt-20">
            <form
              onSubmit={handleRideSubmit}
              className="bg-white rounded-[22px] p-5 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.42)] text-[#08172E]"
            >
              <h2 className="text-[24px] sm:text-[26px] font-extrabold tracking-[-0.02em] text-[#08172E]">
                Book your ride
              </h2>
              <p className="text-[15px] text-slate-500 mt-1">
                Get availability and the final fare on WhatsApp.
              </p>

              {/* Segmented Tabs */}
              <div className="mt-5 bg-[#F1F5F9] p-1 rounded-xl grid grid-cols-3 gap-1">
                {[
                  { id: 'oneway' as const, label: 'One Way' },
                  { id: 'roundtrip' as const, label: 'Round Trip' },
                  { id: 'local' as const, label: 'Local' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTripType(tab.id)}
                    className={`py-2.5 px-2 rounded-lg text-[14px] sm:text-[15px] cursor-pointer transition-all ${
                      tripType === tab.id
                        ? 'bg-white text-[#08172E] font-bold shadow-xs'
                        : 'text-slate-500 font-semibold hover:text-[#08172E]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-1.5">
                    Pickup Location
                  </label>
                  <LocationInput
                    value={pickup}
                    onChange={setPickup}
                    placeholder="Vijayawada, Guntur, Benz Circle..."
                    className="w-full rounded-xl border border-slate-200 bg-white focus:border-[#F36F21] focus:outline-none px-3.5 py-3 text-[16px] font-medium text-[#08172E] placeholder:text-slate-400"
                  />
                </div>

                {tripType === 'local' ? (
                  <div>
                    <label className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-1.5">
                      Local Package
                    </label>
                    <select
                      value={localPackage}
                      onChange={(e) => setLocalPackage(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white focus:border-[#F36F21] focus:outline-none px-3.5 py-3 text-[16px] font-medium text-[#08172E]"
                    >
                      {LOCAL_PACKAGES.map((pack) => (
                        <option key={pack} value={pack}>
                          {pack}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-1.5">
                      Drop Location
                    </label>
                    <LocationInput
                      value={drop}
                      onChange={setDrop}
                      placeholder="e.g. Hyderabad, Guntur, Tirupati"
                      className="w-full rounded-xl border border-slate-200 bg-white focus:border-[#F36F21] focus:outline-none px-3.5 py-3 text-[16px] font-medium text-[#08172E] placeholder:text-slate-400"
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-1.5">
                      Journey Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white focus:border-[#F36F21] focus:outline-none px-3 py-3 text-[15px] font-medium text-[#08172E]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-1.5">
                      Journey Time
                    </label>
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white focus:border-[#F36F21] focus:outline-none px-3 py-3 text-[15px] font-medium text-[#08172E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-1.5">
                      Passengers
                    </label>
                    <select
                      value={passengers}
                      onChange={(e) => setPassengers(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white focus:border-[#F36F21] focus:outline-none px-3 py-3 text-[15px] font-medium text-[#08172E]"
                    >
                      {['1', '2', '3', '4', '6', '7', '12', '16', '26', '40'].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-1.5">
                      Preferred Vehicle
                    </label>
                    <select
                      value={vehicleId}
                      onChange={(e) => setVehicleId(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white focus:border-[#F36F21] focus:outline-none px-3 py-3 text-[15px] font-medium text-[#08172E]"
                    >
                      <option value="any">Any suitable vehicle</option>
                      {FLEET.map((car) => (
                        <option key={car.id} value={car.id}>
                          {car.shortName} (₹{car.outstationRatePerKm}/km)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-slate-200 bg-white focus:border-[#F36F21] focus:outline-none px-3.5 py-3 text-[16px] font-medium text-[#08172E] placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full rounded-xl border border-slate-200 bg-white focus:border-[#F36F21] focus:outline-none px-3.5 py-3 text-[16px] font-medium text-[#08172E] placeholder:text-slate-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 rounded-xl bg-[#22B14C] hover:bg-[#1a9c40] text-white font-bold text-[16px] inline-flex items-center justify-center gap-2.5 shadow-md cursor-pointer transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Send Booking Enquiry on WhatsApp</span>
                </button>

                <p className="text-center text-[13px] text-slate-500 leading-relaxed pt-0.5">
                  Prefer to talk?{' '}
                  <a
                    href={`tel:${BRAND.phoneRaw}`}
                    className="font-semibold text-[#08172E] underline hover:text-[#F36F21]"
                  >
                    Call {BRAND.whatsappNumber.slice(2)}
                  </a>
                  . Bookings are confirmed only after we reply.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 3. POPULAR ROUTES */}
      <section id="h2-routes" className="bg-white py-14 sm:py-20 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D95B16]">
                OUTSTATION
              </div>
              <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight mt-1">
                Popular Routes
              </h2>
              <p className="text-[16px] sm:text-[17px] text-slate-500 mt-1.5">
                Outstation cabs from Vijayawada &amp; Guntur to top destinations
              </p>
            </div>

            <Link
              to="/outstation-cabs"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:border-[#08172E] text-[15px] font-bold text-[#08172E] self-start sm:self-auto transition-colors"
            >
              <span>All routes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {HOME_TWO_ROUTES.map((route) => (
              <div
                key={route.slug}
                className="group rounded-[20px] border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
              >
                <Link
                  to={`/routes/${route.slug}`}
                  className={`relative aspect-[3/2] overflow-hidden block ${
                    route.objectFit === 'contain' ? 'bg-white' : 'bg-slate-900'
                  }`}
                >
                  <img
                    src={route.image}
                    alt={`${route.from} to ${route.to} cab`}
                    className={`w-full h-full group-hover:scale-[1.03] transition-transform duration-300 ${
                      route.objectFit === 'contain' ? 'object-contain' : 'object-cover'
                    }`}
                  />
                  {!route.isBannerPoster && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/15 to-transparent" />
                      <div className="absolute inset-x-0 top-0 p-4 text-white">
                        <div className="flex items-center gap-1.5 font-extrabold text-[18px] tracking-tight drop-shadow">
                          <span>{route.from}</span>
                          <ArrowRight className="w-4 h-4 text-[#FBBF24]" />
                          <span className="text-[#FDE047]">{route.to} Cabs</span>
                        </div>
                        <div className="flex items-center gap-1 text-[12px] text-white/90 font-medium mt-0.5 drop-shadow">
                          <MapPin className="w-3 h-3 text-[#FBBF24] shrink-0" />
                          <span>{route.landmarkNote}</span>
                        </div>
                      </div>
                    </>
                  )}
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-[20px] font-extrabold text-[#08172E] flex flex-wrap items-center gap-1.5 tracking-[-0.015em]">
                      <span>{route.from}</span>
                      <ArrowRight className="w-4 h-4 text-[#F36F21]" />
                      <span>{route.to} Cabs</span>
                    </h3>

                    <div className="flex items-center gap-4 text-[14px] text-slate-500 font-medium mt-2">
                      <span className="inline-flex items-center gap-1.5">
                        <RouteIcon className="w-4 h-4 text-slate-400" />
                        <span>{route.distanceLabel}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-slate-400" />
                        <span>{route.durationLabel}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-end justify-between pt-2 border-t border-slate-100">
                    <div>
                      <div className="text-[13px] text-slate-500 font-medium">Starting from</div>
                      <div className="text-[28px] font-extrabold text-[#08172E] leading-tight tracking-tight">
                        {formatINR(route.startingFare)}
                      </div>
                    </div>

                    <Link
                      to={`/routes/${route.slug}`}
                      aria-label={`View ${route.from} to ${route.to} route details`}
                      className="w-11 h-11 rounded-full bg-slate-100 hover:bg-[#F36F21] text-[#08172E] hover:text-white flex items-center justify-center transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR VEHICLES */}
      <section id="h2-vehicles" className="bg-[#F8FAFC] py-14 sm:py-20 border-t border-slate-100 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight">
                Our Vehicles
              </h2>
              <p className="text-[16px] sm:text-[17px] text-slate-500 mt-1.5">
                Choose the right car for your group and luggage
              </p>
            </div>

            <Link
              to="/fleet"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-[#08172E] text-[15px] font-bold text-[#08172E] self-start sm:self-auto transition-colors"
            >
              <span>All vehicles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 mt-6">
            {[
              { id: 'all' as const, label: `All Fleet (${FLEET.length})` },
              { id: 'cars' as const, label: 'Sedans & SUVs' },
              { id: 'coaches' as const, label: 'Urbania, Tempo & Buses' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setVehicleTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer border transition-colors ${
                  vehicleTab === tab.id
                    ? 'bg-[#08172E] text-white border-[#08172E]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#08172E] hover:text-[#08172E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-7">
            {filteredVehicles.map((car) => {
              const badgeText = VEHICLE_BADGE_MAP[car.id] || car.categoryLabel.toUpperCase();
              const detailLink =
                car.category === ('traveller' as VehicleCategory)
                  ? `/bus-and-mini-bus?coach=${car.id}`
                  : `/car-rental?car=${car.id}`;

              return (
                <div
                  key={car.id}
                  className="rounded-[20px] border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <Link
                      to={detailLink}
                      className="relative h-56 sm:h-60 bg-slate-100 block overflow-hidden group"
                    >
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white text-[#08172E] text-[12px] font-extrabold uppercase tracking-wide shadow-sm">
                        {badgeText}
                      </span>
                    </Link>

                    <div className="p-5 sm:p-6 space-y-3.5">
                      <Link to={detailLink} className="block">
                        <h3 className="text-[21px] font-extrabold text-[#08172E] hover:text-[#F36F21] transition-colors tracking-[-0.015em]">
                          {car.name}
                        </h3>
                      </Link>

                      <div className="grid grid-cols-2 gap-y-2.5 gap-x-3 text-[14px] text-slate-600 font-medium">
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>{car.seating}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Snowflake className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>AC</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 col-span-2">
                          <Briefcase className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>{car.luggage}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 space-y-4">
                    <div className="border-t border-slate-100 pt-4">
                      <div className="text-[30px] font-extrabold text-[#08172E] leading-none tracking-tight">
                        ₹{car.outstationRatePerKm}
                      </div>
                      <div className="text-[13px] text-slate-500 mt-1">per km</div>
                      <div className="text-[13px] text-slate-500 mt-1">
                        Min {car.minKmPerDay} km/day · Driver allowance ₹{car.driverBatta}/day
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => openBooking({ vehicleId: car.id })}
                        className="flex-1 py-3 px-4 rounded-xl bg-[#22B14C] hover:bg-[#1a9c40] text-white font-bold text-[15px] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Book</span>
                      </button>

                      <a
                        href={`tel:${BRAND.phoneRaw}`}
                        aria-label={`Call to book ${car.name}`}
                        className="w-11 h-11 rounded-xl border border-slate-200 hover:border-[#08172E] bg-white text-[#08172E] flex items-center justify-center shrink-0 transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US HIGHLIGHTS */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: 'Experienced Drivers',
              body: 'Drivers who know the Vijayawada, Guntur & Hyderabad highways and city routes well.',
              icon: UserCheck,
            },
            {
              title: 'Comfortable Vehicles',
              body: 'Clean, well-maintained AC sedans, SUVs, Force Urbania and coaches for every group size.',
              icon: CarFront,
            },
            {
              title: 'Affordable Pricing',
              body: 'Transparent per-km, hourly and fixed Hyderabad drop fares with no hidden fees.',
              icon: IndianRupee,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[20px] border border-slate-200 bg-white p-6 space-y-4 shadow-2xs"
              >
                <div className="w-12 h-12 rounded-xl bg-[#08172E] text-[#F36F21] flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-[21px] font-extrabold text-[#08172E] tracking-[-0.015em]">
                  {item.title}
                </h3>
                <p className="text-[16px] text-slate-500 leading-[1.6]">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5B. TRIP GUIDE & VEHICLES / FARES EDITORIAL CONTENT */}
      <section id="h2-trip-guide" className="bg-white py-12 sm:py-16 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-4">
            <h2 className="text-[30px] sm:text-[36px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-[1.15]">
              {cfg.guideTitle}
            </h2>
            <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.7]">
              {cfg.guideIntro1}
            </p>
            <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.7]">
              {cfg.guideIntro2}
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-[21px] sm:text-[23px] font-extrabold tracking-[-0.015em] text-[#08172E]">
              One way or round trip
            </h3>
            <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.7]">
              {cfg.oneWayText}
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-[21px] sm:text-[23px] font-extrabold tracking-[-0.015em] text-[#08172E]">
              Booking
            </h3>
            <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.7]">
              Send your pickup point, date and time on WhatsApp. We confirm the car and the final
              fare before the trip.
            </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-100">
            <h2 className="text-[26px] sm:text-[32px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-[1.2]">
              {cfg.faresHeading}
            </h2>
            <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.7]">
              Fares for this route are shared on request. Send an enquiry and we&rsquo;ll reply
              with the best price.
            </p>
            <p className="text-[14px] sm:text-[15px] text-slate-500 leading-[1.6]">
              Fares are indicative and exclude tolls, parking, interstate permit and driver night
              charges unless stated. Final fare is confirmed before the trip.
            </p>
          </div>
        </div>
      </section>

      {/* 6. DARK NAVY ABOUT US SECTION */}
      <section id="h2-about" className="bg-[#08172E] text-white py-16 sm:py-24 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F36F21]">
              ABOUT US
            </div>
            <h2 className="text-[34px] sm:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.12] text-white">
              About Amaravathi Car Travels
            </h2>
            <p className="text-[19px] text-white/95 font-medium leading-[1.6]">
              Amaravathi Car Travels is a car rental and outstation cab service based in Benz Circle,
              Vijayawada.
            </p>
            <p className="text-[16px] sm:text-[17px] text-slate-300 leading-[1.65]">
              Amaravathi Car Travels is an owner-operated car, Force Urbania, Tempo Traveller and
              luxury bus service based in Vijayawada. We provide cars with experienced drivers for
              outstation trips, one-way drops to Hyderabad &amp; Guntur, round trips, airport
              transfers (Gannavaram VGA &amp; Shamshabad RGIA) and local travel across Vijayawada
              and Amaravati.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white font-bold text-[15px] transition-colors"
              >
                <span>More about us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { value: BRAND.yearsExperience, label: 'Years Experience' },
              { value: BRAND.happyTravelers, label: 'Happy Travelers' },
              { value: BRAND.verifiedVehicles, label: 'Verified Vehicles' },
              { value: '24/7', label: 'Dispatch Support' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 sm:p-6 space-y-1"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-[#F36F21] tracking-tight">
                  {stat.value}
                </div>
                <div className="text-[14px] font-medium text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER REVIEWS */}
      <section id="h2-reviews" className="bg-white py-14 sm:py-20 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto">
            <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D95B16]">
              REVIEWS
            </div>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight mt-1.5">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-9">
            {HOME_TWO_REVIEWS.map((review) => (
              <div
                key={review.name}
                className="rounded-[20px] border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-[#F36F21] fill-[#F36F21]"
                      />
                    ))}
                  </div>
                  <p className="text-[16px] text-slate-600 leading-[1.6]">{review.quote}</p>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <div className="w-10 h-10 rounded-full bg-[#E8EEFA] text-[#08172E] font-extrabold text-[15px] flex items-center justify-center shrink-0">
                    {review.initial}
                  </div>
                  <div className="font-bold text-[15px] text-[#08172E]">{review.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section id="h2-faq" className="bg-[#F8FAFC] py-14 sm:py-20 border-t border-slate-100 scroll-mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D95B16]">
              FAQ
            </div>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight mt-1.5">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-7 bg-white rounded-[20px] border border-slate-200 divide-y divide-slate-200 overflow-hidden shadow-2xs">
            {HOME_TWO_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4.5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 cursor-pointer transition-colors"
                  >
                    <span className="font-bold text-[16px] sm:text-[17px] text-[#08172E]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#F36F21]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-[15px] sm:text-[16px] text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. GET IN TOUCH / CONTACT US */}
      <section id="h2-contact" className="bg-white py-14 sm:py-20 border-t border-slate-100 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D95B16]">
              GET IN TOUCH
            </div>
            <h2 className="text-[34px] sm:text-[42px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight mt-1.5">
              Contact Us
            </h2>
            <p className="text-[17px] text-slate-500 mt-1.5">
              Call, WhatsApp or send us a message
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="rounded-[20px] border border-slate-200 bg-white hover:border-[#08172E] p-5 flex items-center gap-4 shadow-2xs transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#08172E] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-slate-400">
                    CALL
                  </div>
                  <div className="text-[19px] font-extrabold text-[#08172E] mt-0.5">
                    {BRAND.phoneDisplay}
                  </div>
                  <div className="text-[15px] text-slate-500">{BRAND.phoneDigitsZero}</div>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl(
                  `Hello ${BRAND.name}, I would like to enquire about cab / bus tariff.`
                )}
                target="_blank"
                rel="noreferrer"
                className="rounded-[20px] border border-slate-200 bg-white hover:border-[#22B14C] p-5 flex items-center gap-4 shadow-2xs transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#22B14C] text-white flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-slate-400">
                    WHATSAPP
                  </div>
                  <div className="text-[19px] font-extrabold text-[#08172E] mt-0.5">
                    {BRAND.phoneDisplay}
                  </div>
                </div>
              </a>

              <div className="rounded-[20px] border border-slate-200 bg-white p-5 flex items-start gap-3.5 shadow-2xs">
                <MapPin className="w-5 h-5 text-[#D95B16] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-bold text-[16px] text-[#08172E]">{BRAND.name}</div>
                  <div className="text-[15px] text-slate-600 leading-relaxed">
                    {BRAND.headOffice.address}
                  </div>
                  <a
                    href="https://maps.google.com/?q=Benz+Circle+Vijayawada+520010"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-[15px] font-bold text-[#D95B16] hover:underline pt-0.5"
                  >
                    Get directions
                  </a>
                </div>
              </div>

              <div className="rounded-[20px] border border-slate-200 overflow-hidden bg-slate-100 shadow-2xs">
                <iframe
                  title={`${BRAND.name} Location Map`}
                  src="https://maps.google.com/maps?q=Benz%20Circle%20Vijayawada%20520010&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-56 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="lg:col-span-6 rounded-[22px] border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4"
            >
              <div>
                <h3 className="text-[24px] font-extrabold text-[#08172E] tracking-tight">
                  Send us a message
                </h3>
                <p className="text-[15px] text-slate-500 mt-1">
                  For bookings, the WhatsApp form is the fastest way to reach us.
                </p>
              </div>

              <div>
                <label className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-1.5">
                  NAME
                </label>
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white focus:border-[#F36F21] focus:outline-none px-3.5 py-3 text-[16px] font-medium text-[#08172E]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-1.5">
                  MOBILE
                </label>
                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white focus:border-[#F36F21] focus:outline-none px-3.5 py-3 text-[16px] font-medium text-[#08172E]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-1.5">
                  EMAIL (OPTIONAL)
                </label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white focus:border-[#F36F21] focus:outline-none px-3.5 py-3 text-[16px] font-medium text-[#08172E]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-1.5">
                  MESSAGE
                </label>
                <textarea
                  rows={4}
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white focus:border-[#F36F21] focus:outline-none px-3.5 py-3 text-[16px] font-medium text-[#08172E]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl bg-[#08172E] hover:bg-[#0f2549] text-white font-bold text-[16px] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <HomeTwoFooter />

      <HomeTwoMobileBar />
    </div>
  );
};
