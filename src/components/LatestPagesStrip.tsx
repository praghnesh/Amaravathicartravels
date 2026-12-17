import React from 'react';
import { Link } from 'react-router-dom';
import { MEDIA } from '../assets/media';

const LATEST_PAGES = [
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
    title: 'Toyota Innova Crysta (7+1)',
    img: MEDIA.fleetCrysta,
    to: '/car-rental?car=innova-crysta',
  },
  {
    title: 'Swift Dzire & Etios (4+1)',
    img: MEDIA.fleetSedan,
    to: '/car-rental?car=swift-dzire',
  },
  {
    title: 'Maruti Ertiga SUV (6+1)',
    img: MEDIA.fleetMpv,
    to: '/car-rental?car=maruti-ertiga',
  },
  {
    title: '12 & 17 Seater Tempo',
    img: MEDIA.fleetTraveller,
    to: '/bus-and-mini-bus?coach=tempo-traveller',
  },
  {
    title: 'Hyderabad ⇄ Vijayawada',
    img: MEDIA.heroBg,
    to: '/routes/hyderabad-to-vijayawada',
  },
];

export const LatestPagesStrip: React.FC = () => (
  <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-12 pt-4 space-y-5">
    <div className="flex items-center gap-3">
      <h2 className="font-condensed text-2xl sm:text-3xl font-extrabold text-neutral-950 uppercase tracking-wide shrink-0">
        LATEST PAGES
      </h2>
      <div className="flex-1 h-0.5 bg-slate-200" />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {LATEST_PAGES.map((card) => (
        <Link key={card.title} to={card.to} className="group block space-y-2">
          <div className="w-full sm:h-48 bg-slate-50 flex items-center justify-center overflow-hidden border border-slate-200">
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-auto max-h-[380px] sm:h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
            />
          </div>
          <div className="text-center font-condensed text-lg font-extrabold text-[#C61D1D] uppercase group-hover:underline">
            {card.title}
          </div>
        </Link>
      ))}
    </div>
  </section>
);
