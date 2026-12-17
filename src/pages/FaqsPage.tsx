import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { MEDIA } from '../assets/media';
import { SocialShareBar } from '../components/SocialShareBar';
import { LatestPagesStrip } from '../components/LatestPagesStrip';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { usePageSeo } from '../hooks/usePageSeo';

const FAQ_ITEMS = [
  {
    q: '1. What services does Amaravathi Car Travels offer?',
    a: `${BRAND.name} provides Sedans, 7-Seater SUVs (Ertiga, Innova & Innova Crysta), Force Urbania, AC Tempo Traveller, AC Mini Bus, and 40-Seater Luxury Bus rentals in Vijayawada. Services cover local hourly packages (4h/6h/8h/10h/12h), fixed Hyderabad ⇄ Vijayawada/Guntur highway drops, airport pickups (VGA & RGIA), corporate staff transport, wedding guest shuttles, and customised pilgrimage tours.`,
  },
  {
    q: '2. What types of vehicles are available for rent?',
    a: 'Our fleet includes:',
    bullets: [
      'Swift Dzire & Toyota Etios AC Sedans (4+1 Seater)',
      'Maruti Ertiga & Toyota Innova / Innova Crysta (7+1 Seater)',
      '12 and 16 Seater Force Urbania VIP Coaches',
      '12 and 17 Seater AC Tempo Travellers',
      '19, 24 & 26 Seater SML AC Mini Buses',
      '40-Seater Luxury Pushback Tourist Buses & Coaches',
    ],
  },
  {
    q: '3. Are your vehicles available for both local and outstation trips?',
    a: 'Yes. We operate 24/7 for both local Vijayawada / Guntur / Amaravati hourly rentals and outstation journeys across Andhra Pradesh, Telangana, Tamil Nadu, and neighbouring states.',
  },
  {
    q: `4. How can I book a vehicle with ${BRAND.name}?`,
    a: `Call or WhatsApp our Benz Circle dispatch team directly on ${BRAND.phoneDisplay} (${BRAND.phoneDigitsZero}) with your pickup date, pickup area, destination, passenger count, and preferred car or bus. We confirm availability immediately and share a clear tariff breakdown before confirming.`,
  },
  {
    q: '5. Do you provide drivers with the vehicles?',
    a: 'Yes. Every rental includes a licensed, police-verified chauffeur experienced on city roads, NH-65/NH-16 express highways, and Tirumala / Srisailam ghat routes.',
  },
  {
    q: '6. Are your vehicles air-conditioned and suitable for long journeys?',
    a: 'Yes. All our cars, Force Urbanias, Tempo Travellers, Mini Buses, and Luxury Buses feature dual/roof AC, pushback seating, charging ports, and spacious luggage capacity suited for long highway journeys.',
  },
  {
    q: '7. Do you provide customised tour packages?',
    a: 'Yes. We arrange tailored transport itineraries for Tirupati Tirumala, Srisailam, Vizag & Araku Valley, Annavaram, Vijayawada temple circuits, Shirdi, family holidays, corporate offsites, and college excursions.',
  },
  {
    q: '8. Can we rent a vehicle for a wedding or event?',
    a: 'Yes. We provide coordinated fleets of Sedans, Innova Crystas, Force Urbanias, Mini Buses, and 40-Seater Coaches for weddings, receptions, VIP guest pickups from Gannavaram Airport / railway station, and multi-venue event transfers.',
  },
  {
    q: '9. How are your rental charges calculated?',
    a: 'Charges depend on the selected vehicle, trip mode (local hourly package 4h–12h, fixed one-way corridor such as Hyderabad ⇄ Vijayawada / Guntur from ₹5,000, or per-km outstation tariff), travel days, driver batta, state permit, tolls, and parking — all stated clearly before dispatch.',
  },
  {
    q: '10. Is assistance available during the journey?',
    a: `Yes. Our Benz Circle operations desk is reachable 24/7 on ${BRAND.phoneDisplay} for route coordination, flight timing adjustments, or any in-trip support.`,
  },
  {
    q: '11. Do you offer Vijayawada Airport pickup and drop services?',
    a: 'Yes. We provide 24/7 cab, Innova Crysta, Force Urbania, and Mini Bus airport transfers to and from Gannavaram (Vijayawada Airport) as well as Shamshabad Airport (RGIA Hyderabad). Share your flight timing, pickup address, and luggage count when booking.',
  },
  {
    q: '12. How do you maintain vehicle cleanliness and safety?',
    a: 'Every car and bus undergoes routine mechanical inspection, cabin sanitization, clean seat-cover upkeep, and verification of tyre/AC health before dispatch.',
  },
  {
    q: '13. Can I rent a Tempo Traveller or car for a one-day local trip in Vijayawada?',
    a: 'Yes. Cars, Tempo Travellers, Force Urbanias, and Mini Buses can be hired for one-day local packages (4h, 6h, 8h, 10h & 12h slabs), temple sightseeing, business meetings, and family functions across Vijayawada, Guntur & Amaravati.',
  },
  {
    q: '14. Do you provide transportation for school and college tours?',
    a: 'Yes. We arrange group transportation using Tempo Travellers, 26-Seater AC Mini Buses, and 40-Seater Luxury Coaches for educational visits, industrial excursions, and college tours.',
  },
  {
    q: `15. Why should I choose ${BRAND.name}?`,
    a: `${BRAND.name} offers direct owner-operated Benz Circle dispatch on ${BRAND.phoneDisplay}, modern cars and group buses, fixed Hyderabad corridor pricing, verified chauffeurs, and clear written tariff quotes before departure.`,
  },
];

export const FaqsPage: React.FC = () => {
  usePageSeo({
    title: `Frequently Asked Questions (FAQs) | ${BRAND.name}`,
    description:
      'Answers on local hourly car packages (4-12 hrs), Hyderabad ⇄ Vijayawada fixed drops, Force Urbania, Tempo Traveller, Mini Bus & 40-Seater Luxury Bus bookings in Vijayawada.',
  });

  return (
    <div className="bg-white text-neutral-900">
      <section className="max-w-3xl mx-auto px-4 pr-14 sm:px-6 pt-8 pb-12 space-y-6">
        <div className="space-y-4">
          <h1 className="font-condensed text-3xl sm:text-5xl font-extrabold text-neutral-950 uppercase tracking-tight leading-tight">
            FREQUENTLY ASKED QUESTIONS (FAQS)
          </h1>

          <div className="border border-slate-200 overflow-hidden bg-slate-950">
            <img
              src={MEDIA.fleetUrbania}
              alt={`${BRAND.name} Force Urbania, Tempo Traveller, Mini Bus & Car Rentals`}
              className="w-full h-auto object-contain"
            />
          </div>

          <SocialShareBar
            whatsappMessage={`Hello ${BRAND.name}, I have a question regarding cab / bus booking in Vijayawada.`}
          />
        </div>

        <div className="divide-y divide-slate-200 pt-2">
          {FAQ_ITEMS.map((item) => (
            <div key={item.q} className="py-5 space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-neutral-950 leading-snug">
                {item.q}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{item.a}</p>
              {item.bullets && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-700">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#001B8E] text-white p-6 space-y-4">
          <h2 className="font-condensed text-2xl sm:text-3xl font-extrabold uppercase">
            Need a Custom Quote or Instant Cab Dispatch?
          </h2>
          <p className="text-xs sm:text-sm text-white/90">
            Speak directly with our Benz Circle, Vijayawada operations desk 24/7 — no intermediaries.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="px-5 py-2.5 bg-white text-[#001B8E] font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BRAND.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl(`Hello ${BRAND.name}, I want to enquire about cab / bus tariff.`)}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 bg-[#22A84A] text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
            <Link
              to="/tariff"
              className="px-5 py-2.5 border border-white/40 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 hover:bg-white/10"
            >
              <span>View Full Tariff</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <LatestPagesStrip />
    </div>
  );
};
