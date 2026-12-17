import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Navigation,
  IndianRupee,
  Clock,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { MEDIA } from '../assets/media';
import { SocialShareBar } from '../components/SocialShareBar';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const AboutPage: React.FC = () => {
  const { openBooking } = useBookingModal();

  usePageSeo({
    title: 'About Us — Amaravathi Car Travels | Car, Force Urbania & Bus Rentals Vijayawada',
    description:
      'Owner-operated car, Innova Crysta, Force Urbania, Tempo Traveller, Mini Bus & 40-Seater Luxury Bus rental agency headquartered at Benz Circle, Vijayawada since 2014.',
  });

  const missionPoints = [
    'Well-maintained AC Sedans, SUVs, Tempo Travellers, Mini Buses & Coaches suited for varying group sizes',
    'Experienced, police-verified drivers familiar with local roads and major AP / Telangana highways',
    'Transparent rental quotes covering kilometres, hours, batta, tolls, and parking before dispatch',
    'Flexible support for family holidays, temple pilgrimages, airport pickups, corporate staff & wedding events',
    'Timely communication from enquiry and vehicle confirmation through final drop',
  ];

  const fleetSummary = [
    {
      name: 'Sedans & 7-Seater SUVs',
      desc: 'Swift Dzire, Toyota Etios, Maruti Ertiga, Toyota Innova & Innova Crysta for city rides, airport transfers, and fixed Hyderabad corridor drops.',
    },
    {
      name: 'Force Urbania (12 & 16 Seater)',
      desc: 'A spacious, ultra-comfortable VIP choice for family holidays, corporate executives, airport transfers, and outstation journeys.',
    },
    {
      name: 'Tempo Travellers (12 & 17 Seater)',
      desc: 'Convenient AC group transport for Tirupati/Srisailam temple tours, weekend outings, and family functions.',
    },
    {
      name: 'Mini Buses (19 / 24 / 26 Seater)',
      desc: 'Suitable for educational visits, employee outings, wedding guests, and medium-sized group tours.',
    },
    {
      name: '40-Seater Buses & Luxury Coaches',
      desc: 'Pushback 2+2 seating and sleeper coach options for larger groups travelling for events, pilgrimages, and longer holidays.',
    },
  ];

  const servicesList = [
    'Sedans, Innova Crysta, Force Urbania, Tempo Traveller, Mini Bus and 40-Seater Bus rentals',
    'Local hourly car rentals (4h/40km, 6h/60km, 8h/80km, 10h/100km & 12h/120km)',
    'Fixed-rate Hyderabad ⇄ Vijayawada & Hyderabad ⇄ Guntur one-way drops',
    'Outstation journeys across Andhra Pradesh, Telangana, Tamil Nadu & beyond',
    'Corporate staff outings, executive pickups & GST-billed business transportation',
    'School, college and institutional study excursions',
    'Wedding, reception & multi-venue family guest shuttles',
    '24/7 Vijayawada Gannavaram (VGA) & Shamshabad (RGIA) airport transfers',
    'Pilgrimage circuits: Tirupati, Srisailam, Annavaram, Vijayawada Kanaka Durga & Shirdi',
  ];

  const tourHighlights = [
    {
      title: 'Vijayawada Sightseeing',
      desc: 'Kanaka Durga Temple, Prakasam Barrage, Undavalli Caves & Bhavani Island transfers.',
    },
    {
      title: 'Amaravati & Undavalli Caves',
      desc: 'Heritage outings covering Amaralingeswara Swamy Temple, Stupa & Secretariat.',
    },
    {
      title: 'Srisailam',
      desc: 'Family & group transport for Sri Mallikarjuna Swamy and Bhramarambika Devi temples.',
    },
    {
      title: 'Tirupati & Tirumala',
      desc: 'Experienced ghat drivers for Sri Venkateswara Swamy darshan packages.',
    },
    {
      title: 'Visakhapatnam & Araku Valley',
      desc: 'Multi-day coastal and Eastern Ghats holiday rentals from Vijayawada.',
    },
    {
      title: 'Hyderabad Corridor',
      desc: 'Express 24/7 point-to-point sedans, SUVs, Crystas & coaches via NH-65.',
    },
  ];

  const pillars = [
    {
      title: 'Safety First',
      desc: 'Police background verification, commercial badge validation, and highway driving briefing for every chauffeur.',
      icon: ShieldCheck,
    },
    {
      title: 'Clear Rental Quotes',
      desc: 'Understand kilometre allowances, hourly slabs, driver batta, and tolls upfront before confirming.',
      icon: IndianRupee,
    },
    {
      title: 'GPS-Tracked Fleet',
      desc: 'Real-time vehicle tracking with advance driver name, photo & RC sharing for solo travelers and families.',
      icon: Navigation,
    },
    {
      title: '24/7 Benz Circle Dispatch',
      desc: `Speak directly with our Vijayawada headquarters on ${BRAND.phoneDisplay} any hour of day or night.`,
      icon: Clock,
    },
  ];

  const latestPages = [
    {
      title: '19–26 Seater AC Mini Bus',
      img: MEDIA.fleetMinibus,
      to: '/bus-and-mini-bus?coach=mini-bus',
    },
    {
      title: 'Force Urbania 16-Seater',
      img: MEDIA.urbaniaFront,
      to: '/bus-and-mini-bus?coach=force-urbania',
    },
    {
      title: '40-Seater Luxury Coach',
      img: MEDIA.bus40Exterior,
      to: '/bus-and-mini-bus?coach=luxury-bus-40',
    },
    {
      title: 'Hyderabad ⇄ Vijayawada',
      img: MEDIA.heroBg,
      to: '/routes/hyderabad-to-vijayawada',
    },
  ];

  return (
    <div className="bg-white text-neutral-900">
      {/* 1. Editorial Mobile-First About Header + Fleet Photo + 4-Tile Social Bar — Matches Screenshots 10-12 */}
      <section className="max-w-3xl mx-auto px-4 pr-14 sm:px-6 pt-8 pb-8 space-y-5">
        <h1 className="font-condensed text-4xl sm:text-5xl font-extrabold text-neutral-950 uppercase tracking-tight">
          ABOUT US
        </h1>

        <div className="border border-slate-200 overflow-hidden bg-slate-950">
          <img
            src={MEDIA.aboutAllBuses}
            alt={`${BRAND.name} Cars, Tempo Travellers, Mini Buses and 40-Seater Luxury Fleet in Vijayawada`}
            className="w-full h-auto object-contain"
          />
        </div>

        <SocialShareBar
          whatsappMessage={`Hello ${BRAND.name}, I would like to know more about your Vijayawada fleet and tariff.`}
        />

        {/* Welcome Section */}
        <div className="space-y-3 pt-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-neutral-950">
            Welcome to {BRAND.name}
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Headquartered at Benz Circle, Vijayawada, <strong>{BRAND.name}</strong> provides reliable
            car, Force Urbania, Tempo Traveller, AC Mini Bus, and 40-Seater Luxury Coach rental
            services for local sightseeing, airport transfers, fixed Hyderabad corridor drops, corporate
            travel, weddings, and multi-day outstation tours across South India.
          </p>
        </div>

        {/* Our Mission */}
        <div className="space-y-3 pt-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-950">Our Mission</h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Our mission is to make road travel simple, dependable, and stress-free from pickup to drop:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-700">
            {missionPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        {/* Our Approach */}
        <div className="space-y-2.5 pt-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-950">
            Our Approach to Travel
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Whether you need a single AC sedan for an early-morning Gannavaram Airport pickup or a
            40-seater luxury coach for a 3-day Tirupati yatra, we focus on right-sized vehicle
            matching, clear tariff terms, and direct owner accountability before dispatch.
          </p>
        </div>

        {/* Our Fleet */}
        <div className="space-y-3 pt-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-950">Our Fleet</h2>
          <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-base text-slate-700">
            {fleetSummary.map((item) => (
              <li key={item.name}>
                <strong className="text-neutral-950">{item.name}:</strong> {item.desc}
              </li>
            ))}
          </ul>
        </div>

        {/* Our Services */}
        <div className="space-y-3 pt-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-950">Our Services</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-700">
            {servicesList.map((srv) => (
              <li key={srv}>{srv}</li>
            ))}
          </ul>
        </div>

        {/* Tours & Outstation Journeys */}
        <div className="space-y-3 pt-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-950">
            Tours and Outstation Journeys from Vijayawada
          </h2>
          <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-base text-slate-700">
            {tourHighlights.map((t) => (
              <li key={t.title}>
                <strong className="text-neutral-950">{t.title}:</strong> {t.desc}
              </li>
            ))}
          </ul>
        </div>

        {/* Our Commitment & Plan Your Next Journey */}
        <div className="space-y-3 pt-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-950">
            Our Commitment &amp; Booking Support
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Before every journey starts, we confirm your assigned car or coach number, driver contact,
            pickup point, and tariff slab so there are zero last-minute surprises. Call{' '}
            <a href={`tel:${BRAND.phoneRaw}`} className="font-bold text-[#001B8E] underline">
              {BRAND.phoneDisplay}
            </a>{' '}
            to check availability or reserve your vehicle right away.
          </p>
        </div>
      </section>

      {/* 2. Black Stats Strip */}
      <section className="bg-[#0B0B0B] text-white py-10">
        <div className="max-w-5xl mx-auto px-4 pr-14 sm:px-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { value: BRAND.verifiedVehicles, label: 'Cars & Buses' },
            { value: BRAND.happyTravelers, label: 'Happy Passengers' },
            { value: '4.9', label: 'Average Rating' },
            { value: BRAND.yearsExperience, label: 'Years Experience' },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-display text-3xl sm:text-4xl font-extrabold">{stat.value}</div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-white/85">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Four Core Pillars */}
      <section className="py-12 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 pr-14 sm:px-6 space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-950">
            Why Choose {BRAND.name}?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white p-5 border border-slate-200 shadow-xs space-y-2.5"
                >
                  <div className="w-10 h-10 bg-blue-50 border border-blue-200 flex items-center justify-center text-[#001B8E]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-extrabold text-neutral-950">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Benz Circle Dispatch + FAQs Anchor */}
      <section id="faqs" className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 pr-14 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-condensed text-2xl sm:text-3xl font-extrabold uppercase text-neutral-950">
              Frequently Asked Questions Preview
            </h2>
            <div className="space-y-3">
              {[
                {
                  q: 'Are Sedans, Innova Crystas, Force Urbanias & Mini Buses available 24/7?',
                  a: 'Yes — our Benz Circle desk operates round the clock for airport pickups, highway drops to Hyderabad, weddings & tours.',
                },
                {
                  q: 'How do local hourly rentals work?',
                  a: 'Choose 4h/40km, 6h/60km, 8h/80km, 10h/100km or 12h/120km city packages inside Vijayawada, Guntur & Amaravati.',
                },
                {
                  q: 'Do you offer fixed rates between Hyderabad and Vijayawada / Guntur?',
                  a: 'Yes — fixed corridor packages are Sedan ₹5,000, SUV ₹6,000, Innova ₹8,000, and Innova Crysta ₹8,500 (promotional drops from ₹4,999).',
                },
              ].map((faq) => (
                <div key={faq.q} className="bg-slate-50 border border-slate-200 p-4 space-y-1">
                  <div className="font-display text-sm font-bold text-neutral-950 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#22A84A] shrink-0 mt-0.5" />
                    <span>{faq.q}</span>
                  </div>
                  <p className="text-xs text-slate-600 pl-6">{faq.a}</p>
                </div>
              ))}
            </div>
            <Link
              to="/faqs"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#001B8E] hover:underline pt-1"
            >
              <span>Read All 10 FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-5 bg-[#001B8E] text-white p-6 sm:p-7 space-y-4 shadow-xl">
            <div className="inline-flex items-center gap-1.5 text-blue-200 text-xs font-extrabold uppercase">
              <MapPin className="w-4 h-4" />
              <span>Head Office Dispatch</span>
            </div>
            <h3 className="font-display text-xl font-extrabold">{BRAND.headOffice.title}</h3>
            <p className="text-sm text-white/90">{BRAND.headOffice.address}</p>
            <div className="text-xs text-emerald-300 font-semibold">{BRAND.headOffice.hours}</div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => openBooking()}
                className="px-5 py-2.5 bg-white hover:bg-slate-100 text-[#001B8E] font-extrabold text-xs cursor-pointer inline-flex items-center gap-1.5"
              >
                <span>Reserve a Cab</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="px-4 py-2.5 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-xs inline-flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 fill-white" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(`Hello ${BRAND.name}, I need cab / bus availability in Vijayawada.`)}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 border border-white/30 text-white hover:bg-white/10 font-bold text-xs inline-flex items-center gap-1.5"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LATEST PAGES Strip */}
      <section className="max-w-5xl mx-auto px-4 pr-14 sm:px-6 pb-12 space-y-5">
        <div className="flex items-center gap-3">
          <h2 className="font-condensed text-2xl sm:text-3xl font-extrabold text-neutral-950 uppercase tracking-wide shrink-0">
            LATEST PAGES
          </h2>
          <div className="flex-1 h-0.5 bg-slate-200" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {latestPages.map((card) => (
            <Link key={card.title} to={card.to} className="group block space-y-2">
              <div className="h-44 overflow-hidden bg-slate-100 border border-slate-200">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="text-center font-condensed text-lg font-extrabold text-[#C61D1D] uppercase group-hover:underline">
                {card.title}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
