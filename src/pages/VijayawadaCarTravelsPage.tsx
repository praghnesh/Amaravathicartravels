import React from 'react';
import {
  ArrowRight,
  Calendar,
  CarFront,
  CheckCircle2,
  Compass,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import {
  VIJAYAWADA_ONLY_ROUTES,
  VIJAYAWADA_TRAVELS_FAQS,
  VIJAYAWADA_TRAVELS_REVIEWS,
  VIJAYAWADA_TRAVEL_PACKAGES,
} from '../data/vijayawadaData';
import {
  HomeTwoFooter,
  HomeTwoHeader,
  HomeTwoMobileBar,
} from '../components/HomeTwoChrome';
import {
  HomeTwoContactSection,
  HomeTwoFaqSection,
  HomeTwoFleetSection,
  HomeTwoReviewsSection,
  VijayawadaRoutesGrid,
  VijayawadaZonesGrid,
} from '../components/HomeTwoSections';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const VijayawadaCarTravelsPage: React.FC = () => {
  const { openBooking } = useBookingModal();

  usePageSeo({
    title:
      'Vijayawada Car Travels | Outstation Cabs, Temple Tours & Coaches — Amaravathi Car Travels',
    description:
      'Vijayawada Car Travels — Dedicated travel agency at Benz Circle, Vijayawada for outstation cabs, Kanaka Durga & Amaravati darshan, Tirupati & Srisailam tours, and Force Urbania / Tempo Traveller / Bus rentals across all Vijayawada localities.',
    keywords:
      'Vijayawada Car Travels, Best car travels in Vijayawada, Car travels near Benz Circle Vijayawada, Vijayawada outstation cabs, Vijayawada temple tour packages, Vijayawada Force Urbania Tempo Traveller rental',
  });

  const openVijayawadaBooking = () => {
    openBooking({
      mode: 'outstation',
      tripType: 'roundtrip',
      pickup: 'Vijayawada (Benz Circle)',
    });
  };

  return (
    <div className="home-two-theme min-h-screen bg-white text-[#08172E] pb-16 lg:pb-0">
      <HomeTwoHeader variant="dark" onBookClick={openVijayawadaBooking} />

      {/* 1. VIJAYAWADA CAR TRAVELS HERO */}
      <section className="relative bg-gradient-to-b from-[#081529] via-[#0B1C38] to-[#081529] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F36F21]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl"
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-6">
          <div className="space-y-5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-[14px] font-medium text-white/95">
              <MapPin className="w-4 h-4 text-[#F36F21]" />
              <span>Vijayawada Car Travels • Benz Circle HQ</span>
            </div>

            <h1 className="text-[38px] sm:text-[48px] lg:text-[56px] font-extrabold text-white leading-[1.08] tracking-[-0.025em]">
              Vijayawada Car Travels
            </h1>

            <p className="text-[18px] sm:text-[19px] text-slate-300 font-normal leading-[1.6] max-w-2xl">
              Your dedicated Vijayawada travel partner since {BRAND.foundedYear}. Book AC Sedans,
              Innova Crysta SUVs, Force Urbania, Tempo Travellers &amp; Mini Buses directly from
              Vijayawada for outstation trips, temple yatras, airport transfers and wedding travel.
            </p>

            {/* Vijayawada-Only Quick Highlights */}
            <div className="grid grid-cols-3 gap-3 max-w-2xl pt-1">
              {[
                { label: 'Benz Circle HQ', value: '24/7 Desk' },
                { label: 'Vijayawada Pickups', value: 'All 30+ Areas' },
                { label: 'Vijayawada Fleet', value: 'Cars to 40s Bus' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5 sm:p-4 text-left"
                >
                  <div className="text-[12px] text-slate-400 font-medium">{stat.label}</div>
                  <div className="text-[16px] sm:text-[18px] font-extrabold text-[#F36F21] mt-1">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={openVijayawadaBooking}
                className="px-6 py-3.5 rounded-xl bg-[#F36F21] hover:bg-[#e16015] text-white font-bold text-[16px] inline-flex items-center gap-2 shadow-lg shadow-orange-600/20 cursor-pointer transition-colors"
              >
                <span>Plan Vijayawada Trip</span>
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
                  `Hello ${BRAND.name}, I need a car travel quote from Vijayawada.`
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
        </div>
      </section>

      {/* 2. UNIQUE TO PAGE 1: CURATED VIJAYAWADA TOUR & GROUP TRAVEL PACKAGES */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D95B16]">
              VIJAYAWADA TOUR &amp; YATRA SPECIALS
            </div>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight mt-1.5">
              Popular Travel Packages from Vijayawada
            </h2>
            <p className="text-[16px] sm:text-[17px] text-slate-500 mt-1.5">
              Handcrafted family, pilgrimage and wedding travel circuits starting exclusively from
              your Vijayawada doorstep.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VIJAYAWADA_TRAVEL_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="group rounded-[20px] border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[3/2] bg-slate-900 overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-black/25" />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white text-[#08172E] text-[12px] font-extrabold uppercase tracking-wide shadow-sm">
                      {pkg.badge}
                    </span>
                    <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#08172E]/85 text-white text-[12px] font-bold">
                      <Calendar className="w-3.5 h-3.5 text-[#F36F21]" />
                      <span>{pkg.duration}</span>
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <h3 className="text-[20px] font-extrabold text-[#08172E] leading-snug tracking-[-0.015em]">
                      {pkg.title}
                    </h3>
                    <p className="text-[14px] text-slate-600 leading-relaxed">{pkg.routeSummary}</p>
                    <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#08172E] pt-1">
                      <Users className="w-4 h-4 text-[#F36F21] shrink-0" />
                      <span>{pkg.idealVehicles}</span>
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 space-y-3.5 border-t border-slate-100 pt-4">
                  <div className="text-[15px] font-extrabold text-[#08172E]">{pkg.priceLabel}</div>
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        mode: pkg.tripType === 'local' ? 'local' : 'outstation',
                        tripType: pkg.tripType === 'oneway' ? 'oneway' : 'roundtrip',
                        pickup: 'Vijayawada (Benz Circle)',
                        destination: pkg.destination,
                      })
                    }
                    className="w-full py-3 px-4 rounded-xl bg-[#08172E] hover:bg-[#F36F21] text-white font-bold text-[15px] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <span>Book Vijayawada Package</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VIJAYAWADA-ONLY ROUTES GRID */}
      <VijayawadaRoutesGrid
        id="vja-travels-routes"
        eyebrow="VIJAYAWADA OUTSTATION & LOCAL CORRIDORS"
        title="Popular Cabs Departing Vijayawada"
        subtitle="Only Vijayawada departures — click any route for distance, fixed fares and booking details"
        routes={VIJAYAWADA_ONLY_ROUTES}
      />

      {/* 4. VIJAYAWADA TRAVEL FLEET */}
      <HomeTwoFleetSection
        id="vja-travels-fleet"
        title="Vijayawada Travels Fleet"
        subtitle="Choose AC Sedans, SUVs, Force Urbania, Tempo Travellers or Luxury Buses stationed in Vijayawada"
        pricingMode="outstation"
        defaultPickup="Vijayawada"
      />

      {/* 5. WHY CHOOSE VIJAYAWADA CAR TRAVELS */}
      <section className="bg-white py-14 sm:py-16 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: 'Owner-Operated at Benz Circle',
              body: 'Unlike broker portals, our own vehicles and uniformed Vijayawada drivers start directly from our Benz Circle head office.',
              icon: ShieldCheck,
            },
            {
              title: 'Pilgrimage & Ghat Specialists',
              body: 'Chauffeurs experienced on Tirumala Tirupati, Srisailam Nallamala Ghat, Bhadrachalam and Araku hills departing Vijayawada.',
              icon: Compass,
            },
            {
              title: 'Cars, Urbania & Wedding Buses',
              body: 'From Swift Dzire sedans to 16-Seater Force Urbania VIP coaches and 40-Seater AC Sleeper Buses ready across Vijayawada.',
              icon: CarFront,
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

      {/* 6. ALL VIJAYAWADA PICKUP AREAS */}
      <VijayawadaZonesGrid
        id="vja-travels-areas"
        eyebrow="ONLY VIJAYAWADA PICKUP COVERAGE"
        title="Doorstep Pickup in Every Vijayawada Locality"
        subtitle="Click any Vijayawada neighborhood to pre-fill your pickup location and get an instant cab quote."
        actionMode="outstation"
      />

      {/* 7. EDITORIAL GUIDE: VIJAYAWADA CAR TRAVELS */}
      <section className="bg-[#08172E] text-white py-16 sm:py-22">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F36F21]">
              ABOUT VIJAYAWADA CAR TRAVELS
            </div>
            <h2 className="text-[34px] sm:text-[42px] font-extrabold tracking-[-0.025em] leading-[1.12] text-white">
              Trusted Vijayawada Car Travels Since {BRAND.foundedYear}
            </h2>
            <p className="text-[18px] text-white/95 leading-[1.65]">
              Amaravathi Car Travels operates its central dispatch hub right at{' '}
              <strong>Benz Circle, MG Road, Vijayawada</strong> — serving families, pilgrims,
              corporate guests and wedding organizers across Vijayawada for over a decade.
            </p>
            <ul className="space-y-2.5 text-[16px] text-slate-300">
              {[
                'Direct Vijayawada → Hyderabad, RGIA Airport, Tirupati, Srisailam, Vizag & Chennai packages',
                'Kanaka Durga Temple, Undavalli Caves, Prakasam Barrage & Amaravati local car tours',
                'Multi-vehicle coordination for Vijayawada marriage halls (Innova Crysta, Urbania & Buses)',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#F36F21] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { value: BRAND.yearsExperience, label: 'Years in Vijayawada' },
              { value: BRAND.happyTravelers, label: 'Trips Completed' },
              { value: BRAND.verifiedVehicles, label: 'Vijayawada Fleet' },
              { value: BRAND.rating, label: 'Customer Rating' },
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

      {/* 8. VIJAYAWADA TRAVELS REVIEWS */}
      <HomeTwoReviewsSection
        id="vja-travels-reviews"
        title="Vijayawada Families Trust Our Car Travels"
        reviews={VIJAYAWADA_TRAVELS_REVIEWS}
      />

      {/* 9. VIJAYAWADA CAR TRAVELS FAQS */}
      <HomeTwoFaqSection
        id="vja-travels-faq"
        eyebrow="VIJAYAWADA CAR TRAVELS FAQ"
        title="Frequently Asked Questions About Vijayawada Car Travels"
        items={VIJAYAWADA_TRAVELS_FAQS}
      />

      {/* 10. BENZ CIRCLE VIJAYAWADA DISPATCH CONTACT */}
      <HomeTwoContactSection
        id="vja-travels-contact"
        title="Contact Vijayawada Car Travels"
        subtitle="Call, WhatsApp or visit our Benz Circle, Vijayawada head office 24/7"
        whatsappInquiryMessage={`Hello ${BRAND.name}, I would like to enquire about Vijayawada Car Travels packages.`}
      />

      <HomeTwoFooter />

      <HomeTwoMobileBar
        whatsappMessage={`Hello ${BRAND.name}, I want to book Vijayawada Car Travels.`}
      />
    </div>
  );
};
