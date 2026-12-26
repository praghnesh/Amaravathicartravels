import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
  Route as RouteIcon,
  Snowflake,
  Star,
  Users,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl, formatINR } from '../config/brand';
import { FLEET, VehicleCategory } from '../data/fleet';
import {
  VIJAYAWADA_LOCALITY_ZONES,
  VijayawadaFaqItem,
  VijayawadaReviewItem,
  VijayawadaRouteCardItem,
} from '../data/vijayawadaData';
import { useBookingModal } from '../context/BookingModalContext';
import { WhatsAppIcon } from './WhatsAppIcon';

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

interface VijayawadaRoutesGridProps {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  routes: VijayawadaRouteCardItem[];
}

export const VijayawadaRoutesGrid: React.FC<VijayawadaRoutesGridProps> = ({
  id = 'vja-routes',
  eyebrow,
  title,
  subtitle,
  routes,
}) => (
  <section id={id} className="bg-white py-14 sm:py-20 scroll-mt-16 border-t border-slate-100">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D95B16]">
            {eyebrow}
          </div>
          <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight mt-1">
            {title}
          </h2>
          <p className="text-[16px] sm:text-[17px] text-slate-500 mt-1.5">{subtitle}</p>
        </div>

        <Link
          to="/outstation-cabs"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:border-[#08172E] text-[15px] font-bold text-[#08172E] self-start sm:self-auto transition-colors"
        >
          <span>Fare calculator</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {routes.map((route) => (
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
                  aria-label={`View ${route.from} to ${route.to} cabs`}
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
);

interface HomeTwoFleetSectionProps {
  id?: string;
  title: string;
  subtitle: string;
  pricingMode?: 'outstation' | 'local';
  defaultPickup?: string;
}

export const HomeTwoFleetSection: React.FC<HomeTwoFleetSectionProps> = ({
  id = 'vja-vehicles',
  title,
  subtitle,
  pricingMode = 'outstation',
  defaultPickup = 'Vijayawada',
}) => {
  const { openBooking } = useBookingModal();
  const [vehicleTab, setVehicleTab] = useState<'all' | 'cars' | 'coaches'>('all');

  const filteredVehicles = FLEET.filter((v) => {
    if (vehicleTab === 'cars') return v.category !== 'traveller';
    if (vehicleTab === 'coaches') return v.category === 'traveller';
    return true;
  });

  return (
    <section
      id={id}
      className="bg-[#F8FAFC] py-14 sm:py-20 border-t border-slate-100 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D95B16]">
              VIJAYAWADA FLEET
            </div>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight mt-1">
              {title}
            </h2>
            <p className="text-[16px] sm:text-[17px] text-slate-500 mt-1.5">{subtitle}</p>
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
            { id: 'all' as const, label: `All Vijayawada Fleet (${FLEET.length})` },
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
                      alt={`${car.name} in Vijayawada`}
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
                    {pricingMode === 'local' ? (
                      <>
                        <div className="text-[30px] font-extrabold text-[#08172E] leading-none tracking-tight">
                          {formatINR(car.hourly4hr40km)}
                        </div>
                        <div className="text-[13px] text-slate-500 mt-1">
                          4 Hrs / 40 Km Vijayawada local slab
                        </div>
                        <div className="text-[13px] text-slate-500 mt-1">
                          8h/80km {formatINR(car.hourly8hr80km)} · Outstation ₹{car.outstationRatePerKm}/km
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-[30px] font-extrabold text-[#08172E] leading-none tracking-tight">
                          ₹{car.outstationRatePerKm}
                        </div>
                        <div className="text-[13px] text-slate-500 mt-1">
                          per km from Vijayawada
                        </div>
                        <div className="text-[13px] text-slate-500 mt-1">
                          Min {car.minKmPerDay} km/day · Driver allowance ₹{car.driverBatta}/day
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        openBooking({
                          pickup: defaultPickup,
                          mode: pricingMode === 'local' ? 'local' : 'outstation',
                          vehicleId: car.id,
                        })
                      }
                      className="flex-1 py-3 px-4 rounded-xl bg-[#22B14C] hover:bg-[#1a9c40] text-white font-bold text-[15px] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Book in Vijayawada</span>
                    </button>

                    <a
                      href={`tel:${BRAND.phoneRaw}`}
                      aria-label={`Call to book ${car.name} in Vijayawada`}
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
  );
};

interface VijayawadaZonesGridProps {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  actionMode?: 'local' | 'outstation';
}

export const VijayawadaZonesGrid: React.FC<VijayawadaZonesGridProps> = ({
  id = 'vja-zones',
  eyebrow,
  title,
  subtitle,
  actionMode = 'outstation',
}) => {
  const { openBooking } = useBookingModal();

  return (
    <section id={id} className="bg-[#F8FAFC] py-14 sm:py-20 border-t border-slate-100 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D95B16]">
            {eyebrow}
          </div>
          <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight mt-1.5">
            {title}
          </h2>
          <p className="text-[16px] sm:text-[17px] text-slate-500 mt-1.5 max-w-2xl">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VIJAYAWADA_LOCALITY_ZONES.map((z) => (
            <div
              key={z.zone}
              className="rounded-[20px] border border-slate-200 bg-white p-5 sm:p-6 space-y-4 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wide text-[#D95B16]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{z.badge}</span>
                </span>
              </div>
              <h3 className="text-[18px] font-extrabold text-[#08172E] leading-snug">{z.zone}</h3>
              <div className="flex flex-wrap gap-1.5">
                {z.areas.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => openBooking({ pickup: `${area}, Vijayawada`, mode: actionMode })}
                    className="px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-[#08172E] hover:text-white border border-slate-200 text-[13px] font-medium text-slate-700 cursor-pointer transition-colors"
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const HomeTwoReviewsSection: React.FC<{
  id?: string;
  eyebrow?: string;
  title: string;
  reviews: VijayawadaReviewItem[];
}> = ({ id = 'vja-reviews', eyebrow = 'VIJAYAWADA REVIEWS', title, reviews }) => (
  <section id={id} className="bg-white py-14 sm:py-20 scroll-mt-16 border-t border-slate-100">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="text-center max-w-xl mx-auto">
        <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D95B16]">
          {eyebrow}
        </div>
        <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight mt-1.5">
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-9">
        {reviews.map((review) => (
          <div
            key={review.name}
            className="rounded-[20px] border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#F36F21] fill-[#F36F21]" />
                ))}
              </div>
              <p className="text-[16px] text-slate-600 leading-[1.6]">{review.quote}</p>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <div className="w-10 h-10 rounded-full bg-[#E8EEFA] text-[#08172E] font-extrabold text-[15px] flex items-center justify-center shrink-0">
                {review.initial}
              </div>
              <div>
                <div className="font-bold text-[15px] text-[#08172E]">{review.name}</div>
                <div className="text-[13px] text-slate-500">{review.area}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const HomeTwoFaqSection: React.FC<{
  id?: string;
  eyebrow?: string;
  title: string;
  items: VijayawadaFaqItem[];
}> = ({ id = 'vja-faq', eyebrow = 'FAQ', title, items }) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section
      id={id}
      className="bg-[#F8FAFC] py-14 sm:py-20 border-t border-slate-100 scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D95B16]">
            {eyebrow}
          </div>
          <h2 className="text-[32px] sm:text-[40px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight mt-1.5">
            {title}
          </h2>
        </div>

        <div className="mt-7 bg-white rounded-[20px] border border-slate-200 divide-y divide-slate-200 overflow-hidden shadow-2xs">
          {items.map((item, idx) => {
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
  );
};

export const HomeTwoContactSection: React.FC<{
  id?: string;
  title?: string;
  subtitle?: string;
  whatsappInquiryMessage: string;
}> = ({
  id = 'vja-contact',
  title = 'Contact Vijayawada Dispatch',
  subtitle = 'Call, WhatsApp or visit our Benz Circle, Vijayawada head office',
  whatsappInquiryMessage,
}) => {
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `*Vijayawada Contact Message — ${BRAND.name}*`,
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
    <section id={id} className="bg-white py-14 sm:py-20 border-t border-slate-100 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D95B16]">
            VIJAYAWADA OFFICE
          </div>
          <h2 className="text-[34px] sm:text-[42px] font-extrabold tracking-[-0.025em] text-[#08172E] leading-tight mt-1.5">
            {title}
          </h2>
          <p className="text-[17px] text-slate-500 mt-1.5">{subtitle}</p>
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
                  CALL 24/7 DISPATCH
                </div>
                <div className="text-[19px] font-extrabold text-[#08172E] mt-0.5">
                  {BRAND.phoneDisplay}
                </div>
                <div className="text-[15px] text-slate-500">{BRAND.phoneDigitsZero}</div>
              </div>
            </a>

            <a
              href={buildWhatsAppUrl(whatsappInquiryMessage)}
              target="_blank"
              rel="noreferrer"
              className="rounded-[20px] border border-slate-200 bg-white hover:border-[#22B14C] p-5 flex items-center gap-4 shadow-2xs transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#22B14C] text-white flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-slate-400">
                  WHATSAPP BOOKING
                </div>
                <div className="text-[19px] font-extrabold text-[#08172E] mt-0.5">
                  {BRAND.phoneDisplay}
                </div>
              </div>
            </a>

            <div className="rounded-[20px] border border-slate-200 bg-white p-5 flex items-start gap-3.5 shadow-2xs">
              <MapPin className="w-5 h-5 text-[#D95B16] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-bold text-[16px] text-[#08172E]">{BRAND.headOffice.title}</div>
                <div className="text-[15px] text-slate-600 leading-relaxed">
                  {BRAND.headOffice.address}
                </div>
                <a
                  href="https://maps.google.com/?q=Benz+Circle+Vijayawada+520010"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-[15px] font-bold text-[#D95B16] hover:underline pt-0.5"
                >
                  Get directions to Benz Circle
                </a>
              </div>
            </div>

            <div className="rounded-[20px] border border-slate-200 overflow-hidden bg-slate-100 shadow-2xs">
              <iframe
                title={`${BRAND.name} Benz Circle Vijayawada Map`}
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
                Direct message to our Benz Circle, Vijayawada operations desk on WhatsApp.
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
  );
};
