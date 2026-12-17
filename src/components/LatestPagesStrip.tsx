import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MEDIA } from '../assets/media';

interface LatestPageItem {
  id: string;
  title: string;
  img: string;
  to: string;
  matchPaths?: string[];
}

const LATEST_PAGES: LatestPageItem[] = [
  {
    id: 'mini-bus',
    title: '19 / 26 Seater Mini Bus',
    img: MEDIA.fleetMinibus,
    to: '/bus-and-mini-bus?coach=mini-bus',
    matchPaths: ['/bus-and-mini-bus', '/bus-and-mini-bus?coach=mini-bus'],
  },
  {
    id: 'force-urbania-12',
    title: '12 Seater Force Urbania',
    img: MEDIA.urbaniaCabin,
    to: '/bus-and-mini-bus?coach=force-urbania-12',
    matchPaths: ['/bus-and-mini-bus?coach=force-urbania-12'],
  },
  {
    id: 'force-urbania-16',
    title: '16 Seater Force Urbania',
    img: MEDIA.urbaniaFront,
    to: '/bus-and-mini-bus?coach=force-urbania',
    matchPaths: ['/bus-and-mini-bus?coach=force-urbania'],
  },
  {
    id: 'tempo-traveller',
    title: '12 & 17 Seater Tempo Traveller',
    img: MEDIA.fleetTraveller,
    to: '/bus-and-mini-bus?coach=tempo-traveller',
    matchPaths: ['/bus-and-mini-bus?coach=tempo-traveller', '/bus-and-mini-bus?coach=tempo-12'],
  },
  {
    id: 'luxury-bus-40',
    title: '40 Seater Luxury Bus',
    img: MEDIA.bus40Exterior,
    to: '/bus-and-mini-bus?coach=luxury-bus-40',
    matchPaths: ['/bus-and-mini-bus?coach=luxury-bus-40'],
  },
  {
    id: 'innova-crysta',
    title: 'Toyota Innova Crysta (7+1)',
    img: MEDIA.fleetCrysta,
    to: '/car-rental?car=innova-crysta',
    matchPaths: ['/car-rental', '/car-rental?car=innova-crysta'],
  },
  {
    id: 'toyota-innova',
    title: 'Toyota Innova (7+1)',
    img: MEDIA.fleetInnova,
    to: '/car-rental?car=toyota-innova',
    matchPaths: ['/car-rental?car=toyota-innova'],
  },
  {
    id: 'maruti-ertiga',
    title: 'Maruti Ertiga SUV (6+1)',
    img: MEDIA.fleetMpv,
    to: '/car-rental?car=maruti-ertiga',
    matchPaths: ['/car-rental?car=maruti-ertiga'],
  },
  {
    id: 'swift-dzire',
    title: 'Swift Dzire (4+1 Sedan)',
    img: MEDIA.fleetSedan,
    to: '/car-rental?car=swift-dzire',
    matchPaths: ['/car-rental?car=swift-dzire'],
  },
  {
    id: 'toyota-etios',
    title: 'Toyota Etios (4+1 Sedan)',
    img: MEDIA.fleetEtios,
    to: '/car-rental?car=toyota-etios',
    matchPaths: ['/car-rental?car=toyota-etios'],
  },
  {
    id: 'hyd-vja',
    title: 'Hyderabad to Vijayawada Cabs',
    img: MEDIA.heroBg,
    to: '/routes/hyderabad-to-vijayawada',
    matchPaths: ['/routes/hyderabad-to-vijayawada'],
  },
  {
    id: 'gnt-hyd',
    title: 'Guntur to Hyderabad Cabs',
    img: MEDIA.destAmaravati,
    to: '/routes/guntur-to-hyderabad',
    matchPaths: ['/routes/guntur-to-hyderabad'],
  },
  {
    id: 'tirupati',
    title: 'Tirupati & Tirumala',
    img: MEDIA.destTirupati,
    to: '/routes/vijayawada-to-tirupati',
    matchPaths: ['/routes/vijayawada-to-tirupati'],
  },
  {
    id: 'vizag',
    title: 'Vizag',
    img: MEDIA.destVizag,
    to: '/routes/vijayawada-to-vizag',
    matchPaths: ['/routes/vijayawada-to-vizag'],
  },
  {
    id: 'srisailam',
    title: 'Srisailam',
    img: MEDIA.destSrisailam,
    to: '/routes/vijayawada-to-srisailam',
    matchPaths: ['/routes/vijayawada-to-srisailam'],
  },
];

interface LatestPagesStripProps {
  embedded?: boolean;
}

export const LatestPagesStrip: React.FC<LatestPagesStripProps> = ({ embedded = false }) => {
  const { pathname, search } = useLocation();
  const currentUrl = `${pathname}${search}`;

  const visibleItems = LATEST_PAGES.filter((item) => {
    if (item.matchPaths && item.matchPaths.includes(currentUrl)) return false;
    return item.to !== currentUrl;
  });

  const body = (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <h2 className="font-condensed text-2xl sm:text-3xl font-extrabold text-neutral-950 uppercase tracking-wide shrink-0">
          LATEST PAGES
        </h2>
        <div className="flex-1 h-0.5 bg-slate-200" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visibleItems.map((card) => (
          <Link
            key={card.id}
            to={card.to}
            className="group bg-white border border-slate-200 hover:border-[#001B8E] shadow-xs overflow-hidden flex flex-col justify-between transition-all"
          >
            <div className="w-full sm:h-48 bg-slate-50 flex items-center justify-center overflow-hidden">
              <img
                src={card.img}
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
  );

  if (embedded) return <div className="pt-4">{body}</div>;

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-12 pt-4">
      {body}
    </section>
  );
};
