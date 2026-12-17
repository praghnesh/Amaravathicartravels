import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Phone, Users, CheckCircle2, Briefcase } from 'lucide-react';
import { BRAND, buildWhatsAppUrl, formatINR } from '../config/brand';
import { FLEET, VehicleCategory } from '../data/fleet';
import { POPULAR_ROUTE_SPECS } from '../data/popularRoutesData';
import { MEDIA } from '../assets/media';
import { BookingWidget } from '../components/BookingWidget';
import { RouteFareCalculator } from '../components/RouteFareCalculator';
import { PromoCarousel } from '../components/PromoCarousel';
import { ServiceCoverageSeoSection } from '../components/ServiceCoverageSeoSection';
import { SocialShareBar } from '../components/SocialShareBar';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const HomePage: React.FC = () => {
  const { openBooking } = useBookingModal();
  const [heroIdx, setHeroIdx] = useState(0);
  const [fleetFilter, setFleetFilter] = useState<'all' | VehicleCategory>('all');

  usePageSeo({
    title: 'Amaravathi Car Travels | Car, Tempo & Bus Rental Vijayawada — Call +91 93935 91444',
    description:
      'Local car & bus rentals (4/6/8/10/12 hrs), outstation one-way/round-trip cabs to Hyderabad & Guntur, Force Urbania, Tempo Traveller, SML Mini Bus & 40-Seater Luxury Bus in Vijayawada. Call +91 93935 91444.',
  });

  const heroSlides = [
    { src: MEDIA.fleetMinibus, alt: 'SML AC Mini Bus Rental in Vijayawada — Amaravathi Car Travels' },
    { src: MEDIA.fleetCrysta, alt: 'Toyota Innova Crysta Outstation & Local Cab Vijayawada' },
    { src: MEDIA.urbaniaFront, alt: 'Force Urbania 16-Seater VIP Luxury Coach Vijayawada' },
    { src: MEDIA.fleetSedan, alt: 'Swift Dzire AC Sedan ₹13/km Vijayawada' },
    { src: MEDIA.bus40Exterior, alt: '40-Seater AC Luxury Tourist Bus Rental Vijayawada' },
  ];

  useEffect(() => {
    const t = setInterval(() => setHeroIdx((p) => (p + 1) % heroSlides.length), 4500);
    return () => clearInterval(t);
  }, [heroSlides.length]);

  const visibleFleet =
    fleetFilter === 'all' ? FLEET : FLEET.filter((v) => v.category === fleetFilter);

  return (
    <div className="bg-white text-neutral-900">
      {/* 1. MOBILE OPENING HERO SECTION — Matches Screenshot 1 & 2 */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-6 space-y-5">
        <h1 className="font-condensed text-[28px] sm:text-4xl font-extrabold uppercase tracking-tight text-neutral-950 leading-[1.12]">
          Car, Mini Bus &amp; Coach Rental for Vijayawada Local &amp; Highway Travel
        </h1>

        {/* Clean Hero Fleet Photo Showcase */}
        <div className="relative bg-slate-100 border border-slate-200 overflow-hidden shadow-xs">
          <div className="h-[240px] sm:h-[400px] flex items-center justify-center bg-slate-100">
            <img
              key={heroSlides[heroIdx].alt}
              src={heroSlides[heroIdx].src}
              alt={heroSlides[heroIdx].alt}
              className="w-full h-full object-contain"
            />
          </div>

          <button
            type="button"
            aria-label="Previous vehicle"
            onClick={() => setHeroIdx((p) => (p - 1 + heroSlides.length) % heroSlides.length)}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 text-[#001B8E] flex items-center justify-center shadow cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Next vehicle"
            onClick={() => setHeroIdx((p) => (p + 1) % heroSlides.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 text-[#001B8E] flex items-center justify-center shadow cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="absolute bottom-2 inset-x-0 flex justify-center gap-1.5">
            {heroSlides.map((s, idx) => (
              <button
                key={s.alt}
                type="button"
                aria-label={`View slide ${idx + 1}`}
                onClick={() => setHeroIdx(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${heroIdx === idx ? 'w-5 bg-[#001B8E]' : 'w-2 bg-slate-400/70'
                  }`}
              />
            ))}
          </div>
        </div>

        {/* 4-Tile Centered Social Bar — Matches Screenshot 2 */}
        <SocialShareBar
          whatsappMessage={`Hello ${BRAND.name}, please share cab & bus rental details.`}
        />
      </section>

      {/* 2. EDITORIAL INTRO + QUICK FARE WIDGET */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-8 space-y-6">
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900 leading-snug">
            Local Car &amp; Bus Rentals in Vijayawada – {BRAND.name}
          </h2>

          <p className="text-[15px] leading-relaxed text-neutral-800">
            Make city travel and outstation trips easier with{' '}
            <strong className="font-bold text-neutral-950">
              {BRAND.name}&rsquo;s Car, Tempo &amp; Mini Bus Rentals in Vijayawada
            </strong>
            . Whether you are attending a wedding, organising a corporate event, catching an airport flight, travelling between Vijayawada / Guntur and Hyderabad, or planning a family outing, we arrange clean transport that keeps your journey smooth.
          </p>

          <p className="text-[15px] leading-relaxed text-neutral-800">
            Our chauffeur-driven vehicles provide punctual travel between homes, hotels, Benz Circle, Kanuru, Patamata, Governorpet, Gannavaram Airport, offices, function venues, and sightseeing locations. With pickup points and timings agreed in advance, you can rely on one transparent schedule throughout your trip.
          </p>
        </div>

        {/* Instant Route / Hours / Car Type Selector Bar */}
        <BookingWidget />
      </section>

      {/* 3. WHY CHOOSE RENTALS + FEATURES + SUITABLE TRAVEL NEEDS (Screenshots 3-8 Style) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-8 border-t border-slate-100">
        <div className="space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900 leading-snug">
            Why Choose Cab &amp; Bus Rentals for Travel in Vijayawada?
          </h2>

          {[
            {
              title: 'Convenient Group & Family Transportation',
              body: 'Travel together smoothly without coordinating multiple unverified autos or cabs. Pick a comfortable 4-seater Sedan, 7-seater Innova Crysta, 16-seater Force Urbania, 26-seater Mini Bus, or 40-seater Luxury Coach matched to your passengers and luggage.',
            },
            {
              title: 'Simpler Travel Arrangements',
              body: 'One pre-confirmed dispatch handles doorstep pickups, airport arrivals, function venue transfers, and return drops under one transparent quote.',
            },
            {
              title: 'Comfortable Passenger Vehicles',
              body: 'Air-conditioned interiors and clean pushback seating help make short local loops and long highway drives relaxing for seniors, kids, and corporate guests.',
            },
            {
              title: 'Chauffeur-Driven Service',
              body: 'Verified local chauffeurs handle traffic, parking, and highway routes around Benz Circle, Amaravati, Guntur, Tirupati ghats, and NH-65 to Hyderabad.',
            },
            {
              title: 'Flexible Rental Packages',
              body: 'Arrange quick airport drops, 4 / 6 / 8 / 10 / 12 hour local packages, fixed Hyderabad ⇄ Vijayawada / Guntur corridors, or multi-day outstation tours.',
            },
          ].map((block) => (
            <div key={block.title} className="space-y-1.5">
              <h3 className="font-display text-xl sm:text-2xl font-normal text-neutral-900">
                {block.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-neutral-800">{block.body}</p>
            </div>
          ))}
        </div>

        {/* Features of Our Vehicles */}
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900">
            Features of Our Rental Vehicles
          </h2>
          <p className="text-[15px] text-neutral-800">
            Depending on the vehicle selected, available features include:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-[15px] text-neutral-800">
            <li>Air-conditioned passenger cabin with working climate vents</li>
            <li>Comfortable reclining or pushback seats</li>
            <li>Sanitized, clean interiors and upholstery</li>
            <li>Convenient legroom and wide aisle access in Urbania &amp; Buses</li>
            <li>Window curtains for highway shade and privacy</li>
            <li>Generous boot &amp; luggage bays for airport bags and function essentials</li>
            <li>Music &amp; public-address microphone systems in Tempo &amp; Coaches</li>
            <li>Mobile charging facilities and ambient cabin lighting</li>
          </ul>
          <p className="text-[15px] leading-relaxed text-neutral-800">
            Share any additional baggage, boarding or seating requirements before booking so suitable vehicle arrangements can be arranged immediately.
          </p>
        </div>

        {/* Suitable for Different Local Travel Needs */}
        <div className="space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900 leading-snug">
            Suitable for Different Local &amp; Outstation Travel Needs
          </h2>

          {[
            {
              title: 'Weddings and Family Functions',
              body: 'Coordinate marriage guest transportation between railway stations, homes, hotels, and Kalyana Mandapams with uniformed chauffeurs.',
            },
            {
              title: 'Corporate Events and Business Visits',
              body: 'Arrange punctual sedans, executive Innova Crystas, or Force Urbanias for meetings, conferences, Secretariats, and office teams with GST billing.',
            },
            {
              title: 'Family Outings and Celebrations',
              body: 'Keep relatives and friends together during picnics, Tirupati / Srisailam darshans, reunions, birthdays, and anniversaries.',
            },
            {
              title: 'School and College Visits',
              body: 'Book 26-seater SML Mini Buses and 40-seater Luxury Coaches for educational visits, institutional events, and excursions.',
            },
          ].map((need) => (
            <div key={need.title} className="space-y-1.5">
              <h3 className="font-display text-xl font-normal text-neutral-900">{need.title}</h3>
              <p className="text-[15px] leading-relaxed text-neutral-800">{need.body}</p>
            </div>
          ))}

          <div className="space-y-2">
            <h3 className="font-display text-xl font-normal text-neutral-900">
              Vijayawada Sightseeing
            </h3>
            <p className="text-[15px] leading-relaxed text-neutral-800">
              Plan visits to popular attractions such as{' '}
              <strong className="font-bold">
                Kanaka Durga Temple, Prakasam Barrage and Undavalli Caves
              </strong>
              , or nearby Amaravati Buddhist heritage sites depending on your schedule and pickup point.
            </p>
          </div>
        </div>
      </section>

      {/* 4. VEHICLE OPTIONS & OUR FULL FLEET WITH IMAGES, PER-KM & PHONE NUMBER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6 border-t border-slate-200">
        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900">
            Vehicle Options for Local &amp; Outstation Travel
          </h2>
          <p className="text-[15px] text-neutral-800">
            {BRAND.name} offers clean AC transport options for every group size:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-[15px] text-neutral-800">
            <li>
              <strong>Sedans &amp; 6/7-Seater SUVs:</strong> Swift Dzire, Toyota Etios, Maruti Ertiga, Toyota Innova &amp; Innova Crysta (from ₹13/km).
            </li>
            <li>
              <strong>Force Urbania (12 &amp; 16 Seater):</strong> Executive recliner cabin for families &amp; VIP delegates (₹30/km).
            </li>
            <li>
              <strong>Tempo Travellers (12–17 Seater):</strong> Pushback AC coaches for group tours &amp; temple trips (₹24/km).
            </li>
            <li>
              <strong>SML Mini Buses (20–26 Seater):</strong> Practical for wedding guests &amp; institutional outings (₹35/km).
            </li>
            <li>
              <strong>40-Seater AC Luxury &amp; Sleeper Buses:</strong> High-capacity tour coaches for major group journeys (₹48/km).
            </li>
          </ul>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {[
            { id: 'all' as const, label: 'All Fleet (9)' },
            { id: 'sedan' as const, label: 'Sedans' },
            { id: 'mpv' as const, label: 'SUVs' },
            { id: 'luxury' as const, label: 'Innova & Crysta' },
            { id: 'traveller' as const, label: 'Tempo, Urbania & Buses' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFleetFilter(tab.id)}
              className={`px-4 py-1.5 rounded-xs text-xs font-bold cursor-pointer border transition-colors ${fleetFilter === tab.id
                ? 'bg-[#001B8E] text-white border-[#001B8E]'
                : 'bg-white text-neutral-800 border-slate-300 hover:border-[#001B8E]'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleFleet.map((car) => {
            const detailTo =
              car.category === 'traveller'
                ? `/bus-and-mini-bus?coach=${car.id}`
                : `/car-rental?car=${car.id}`;
            return (
              <div
                key={car.id}
                className="bg-white border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <Link
                    to={detailTo}
                    className="relative h-52 bg-slate-950 flex items-center justify-center p-2 group overflow-hidden"
                  >
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 bg-white text-[#001B8E] text-[10px] font-extrabold uppercase">
                      {car.categoryLabel}
                    </span>
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 bg-[#001B8E] text-white text-xs font-extrabold">
                      ₹{car.outstationRatePerKm}/km
                    </span>
                  </Link>

                  <div className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <Link to={detailTo} className="hover:text-[#001B8E] transition-colors">
                        <h3 className="font-bold text-base text-neutral-950 hover:text-[#001B8E]">
                          {car.name}
                        </h3>
                      </Link>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600 shrink-0">
                        <Users className="w-3.5 h-3.5 text-[#001B8E]" /> {car.seating}
                      </span>
                    </div>

                  <div className="grid grid-cols-2 gap-2 bg-slate-50 border border-slate-200 p-2.5 text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">Per Km Rate</span>
                      <strong className="text-[#001B8E]">₹{car.outstationRatePerKm}/km</strong>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">Min / Day</span>
                      <strong>{car.minKmPerDay} km/day</strong>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">4h / 8h Local</span>
                      <span>{formatINR(car.hourly4hr40km)} / {formatINR(car.hourly8hr80km)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">Driver Batta</span>
                      <span>{formatINR(car.driverBatta)}/day</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {car.features.slice(0, 3).map((f) => (
                      <span
                        key={f}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5"
                      >
                        <CheckCircle2 className="w-3 h-3" /> {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4 flex gap-2">
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="flex-1 py-2.5 px-2 bg-[#001B8E] hover:bg-[#001366] text-white font-bold text-xs inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 fill-white" />
                  <span>{BRAND.phoneDigitsZero}</span>
                </a>
                <button
                  type="button"
                  onClick={() => openBooking({ vehicleId: car.id })}
                  className="flex-1 py-2.5 px-2 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-xs cursor-pointer inline-flex items-center justify-center gap-1"
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Book Now</span>
                </button>
              </div>
            </div>
            );
          })}
        </div>
      </section>

      {/* 5. LOCAL RENTAL & FIXED HIGHWAY PACKAGES + RATE CALCULATOR (Screenshot 10) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6 border-t border-slate-200">
        <div className="space-y-3">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900">
            Local Rental &amp; Outstation Packages in Vijayawada
          </h2>
          <p className="text-[15px] leading-relaxed text-neutral-800">
            Choose a package based on duration and distance: our{' '}
            <strong className="font-bold">4 Hrs 40 Kms, 6 Hrs 60 Kms, 8 Hrs 80 Kms, 10 Hrs 100 Kms, and 12 Hours 120 Kms packages</strong>{' '}
            cover full-day local city travel, while fixed outstation corridors connect{' '}
            <strong className="font-bold">Hyderabad ⇄ Vijayawada &amp; Hyderabad ⇄ Guntur</strong> at{' '}
            <strong className="font-bold">Sedan ₹5,000, SUV ₹6,000, Innova ₹8,000, and Crysta ₹8,500</strong> (one-way promotional drops starting from ₹4,999/-).
          </p>

          <p className="text-[15px] font-medium text-neutral-900 pt-1">
            Before confirming your booking, we clarify:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-[15px] text-neutral-800">
            <li>Included hours and kilometres in your chosen slab</li>
            <li>Exact pickup point and odometer distance tracking</li>
            <li>Additional hour and extra kilometre per-unit charges</li>
            <li>Transparent waiting time &amp; toll / parking actuals</li>
            <li>Driver batta and inter-state tax receipts when crossing borders</li>
            <li>Any multi-stop or late-night schedule requirements upfront</li>
          </ul>
        </div>

        {/* Popular Routes Directory Cards + Live Interactive Rate Calculator */}
        <div className="space-y-4 pt-2">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#001B8E]">
            Popular Routes &amp; Live Rate Calculator
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {POPULAR_ROUTE_SPECS.slice(0, 6).map((route) => (
              <Link
                key={route.slug}
                to={`/routes/${route.slug}`}
                className="border border-slate-200 hover:border-[#001B8E] p-4 bg-slate-50/70 hover:bg-white transition-all block space-y-1.5"
              >
                <div className="font-bold text-sm text-[#001B8E]">
                  {route.title} — {route.distanceKm} km
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed">{route.cardSummary}</p>
                <span className="inline-block text-xs font-bold text-[#22A84A]">
                  Calculate Rate →
                </span>
              </Link>
            ))}
          </div>

          <RouteFareCalculator />
        </div>
      </section>

      {/* 6. OFFERS & COACHES CAROUSEL */}
      <PromoCarousel />

      {/* 7. WHY CHOOSE AMARAVATHI CAR TRAVELS & CLOSING BOOKING BLOCK (Screenshots 11-12) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900">
            Why Choose {BRAND.name}?
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-[15px] text-neutral-800 leading-relaxed">
            <li>
              <strong>Vijayawada-Based Assistance:</strong> Coordinate transportation directly with our head office team at {BRAND.headOffice.address}.
            </li>
            <li>
              <strong>Customised Itineraries:</strong> Plan pickups, stops, and drop timings around your family or corporate schedule.
            </li>
            <li>
              <strong>Vehicle Selection Support:</strong> Match the ideal Sedan, Innova Crysta, Force Urbania, Mini Bus, or 40-Seater Coach to your group size and baggage.
            </li>
            <li>
              <strong>Clear Rental Quotations:</strong> Understand package inclusions, fixed corridor fares, and extra charges clearly before starting.
            </li>
            <li>
              <strong>Event Travel Coordination:</strong> Smooth fleet management for weddings, corporate conferences, and family functions.
            </li>
            <li>
              <strong>Chauffeur-Driven Convenience:</strong> Leave highway driving and city navigation to verified, experienced chauffeurs.
            </li>
          </ul>
        </div>

        <div className="space-y-4 border-t border-slate-200 pt-6">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-neutral-900">
            Book Your Car, Tempo or Bus Rental in Vijayawada
          </h2>
          <p className="text-[15px] leading-relaxed text-neutral-800">
            Choose <strong>{BRAND.name}</strong> for punctual city rides, outstation highways, airport pickups, and organised group events across Andhra Pradesh &amp; Telangana.
          </p>
          <p className="text-[15px] leading-relaxed text-neutral-800">
            Share your travel date, passenger count, pickup location, and planned drops to receive an instant confirmed fare on <strong>{BRAND.phoneDisplay}</strong>.
          </p>
          <p className="text-[15px] font-bold text-neutral-950">
            {BRAND.name} &ndash; Comfortable &amp; Trusted Travel Across Vijayawada, Guntur &amp; Hyderabad.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-5 py-3 bg-[#001B8E] hover:bg-[#001366] text-white font-bold text-sm inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Call {BRAND.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl(`Hello ${BRAND.name}, I would like to book a ride.`)}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-sm inline-flex items-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
            <button
              type="button"
              onClick={() => openBooking()}
              className="px-5 py-3 border border-[#001B8E] text-[#001B8E] hover:bg-blue-50 font-bold text-sm cursor-pointer"
            >
              Quick Enquiry
            </button>
          </div>
        </div>

        {/* 8. LATEST PAGES PHOTO CARDS — Matches Screenshots 13-16 */}
        <div className="pt-4 space-y-5">
          <div className="flex items-center gap-4">
            <h2 className="font-condensed text-2xl font-extrabold uppercase tracking-tight text-neutral-950 shrink-0">
              Latest Pages
            </h2>
            <div className="h-px bg-slate-200 flex-1" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: '19 / 26 SEATER MINI BUS',
                image: MEDIA.fleetMinibus,
                to: '/bus-and-mini-bus?coach=mini-bus',
              },
              {
                title: '16 SEATER FORCE URBANIA',
                image: MEDIA.urbaniaFront,
                to: '/bus-and-mini-bus?coach=force-urbania',
              },
              {
                title: '40 SEATER LUXURY BUS',
                image: MEDIA.bus40Exterior,
                to: '/bus-and-mini-bus?coach=luxury-bus-40',
              },
              {
                title: 'TOYOTA INNOVA CRYSTA (7+1)',
                image: MEDIA.fleetCrysta,
                to: '/car-rental?car=innova-crysta',
              },
              {
                title: 'SWIFT DZIRE & ETIOS (4+1)',
                image: MEDIA.fleetSedan,
                to: '/car-rental?car=swift-dzire',
              },
              {
                title: 'MARUTI ERTIGA & INNOVA SUV',
                image: MEDIA.fleetMpv,
                to: '/car-rental?car=maruti-ertiga',
              },
              {
                title: 'HYDERABAD TO VIJAYAWADA CABS',
                image: MEDIA.heroBg,
                to: '/routes/hyderabad-to-vijayawada',
              },
              {
                title: 'GUNTUR TO HYDERABAD CABS',
                image: MEDIA.fleetSedan,
                to: '/routes/guntur-to-hyderabad',
              },
              {
                title: 'TIRUPATI & TIRUMALA',
                image: MEDIA.destTirupati,
                to: '/routes/vijayawada-to-tirupati',
              },
              {
                title: 'VIZAG',
                image: MEDIA.destVizag,
                to: '/routes/vijayawada-to-vizag',
              },
              {
                title: 'SRISAILAM',
                image: MEDIA.destSrisailam,
                to: '/routes/vijayawada-to-srisailam',
              },
            ].map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="group bg-white border border-slate-200 hover:border-[#001B8E] shadow-xs overflow-hidden flex flex-col justify-between transition-all"
              >
                <div className="w-full sm:h-48 bg-slate-50 flex items-center justify-center overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-auto max-h-[380px] sm:h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-3 sm:p-4 bg-white text-center">
                  <h3 className="font-condensed text-lg font-extrabold uppercase tracking-tight text-[#C61D1D] group-hover:text-[#001B8E]">
                    {card.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SEO KEYWORD COVERAGE DIRECTORY */}
      <ServiceCoverageSeoSection />
    </div>
  );
};
