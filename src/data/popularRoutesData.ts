import { MEDIA } from '../assets/media';

export interface PopularRouteSpec {
  slug: string;
  title: string;
  eyebrow: string;
  from: string;
  to: string;
  distanceKm: number;
  duration: string;
  highway: string;
  image: string;
  defaultTripType: 'oneway' | 'roundtrip' | 'local';
  fixedRates?: {
    sedan: number;
    suv: number;
    innova: number;
    crysta: number;
  };
  promoNote?: string;
  cardSummary: string;
  description: string;
}

export const POPULAR_ROUTE_SPECS: PopularRouteSpec[] = [
  {
    slug: 'hyderabad-to-vijayawada',
    title: 'Hyderabad to Vijayawada Cabs',
    eyebrow: 'Fixed Highway Corridor',
    from: 'Hyderabad (City / RGIA Airport)',
    to: 'Vijayawada',
    distanceKm: 275,
    duration: '5 hrs 15 mins',
    highway: 'NH-65 Express Highway',
    image: MEDIA.heroBg,
    defaultTripType: 'oneway',
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
    promoNote: 'Promotional one-way sedan drops start from ₹4,999/- depending on pickup slot.',
    cardSummary: 'One-way fixed drop (275 km) • Sedan ₹5,000 | SUV ₹6,000 | Innova ₹8,000 | Crysta ₹8,500.',
    description:
      'Direct point-to-point pickup from anywhere in Hyderabad, HITEC City, Gachibowli, Secunderabad, or Shamshabad Airport (RGIA) to Benz Circle, Kanuru, Patamata, and all areas of Vijayawada with verified highway drivers.',
  },
  {
    slug: 'vijayawada-to-hyderabad',
    title: 'Vijayawada to Hyderabad Cabs',
    eyebrow: 'Fixed Highway Corridor',
    from: 'Vijayawada',
    to: 'Hyderabad / Shamshabad Airport',
    distanceKm: 275,
    duration: '5 hrs 15 mins',
    highway: 'NH-65 Express Highway',
    image: MEDIA.routeVjaHydOneway,
    defaultTripType: 'oneway',
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
    promoNote: 'Promotional one-way sedan drops start from ₹4,999/- with doorstep pickup across Vijayawada.',
    cardSummary: 'One-way fixed drop (275 km) • Sedan ₹5,000 | SUV ₹6,000 | Innova ₹8,000 | Crysta ₹8,500.',
    description:
      'Punctual doorstep cab pickup across Vijayawada, Gannavaram & Mangalagiri to Hyderabad City or Shamshabad Rajiv Gandhi International Airport (RGIA) with transparent fixed corridor pricing.',
  },
  {
    slug: 'hyderabad-to-guntur',
    title: 'Hyderabad to Guntur Cabs',
    eyebrow: 'Fixed Highway Corridor',
    from: 'Hyderabad (City / RGIA Airport)',
    to: 'Guntur',
    distanceKm: 295,
    duration: '5 hrs 45 mins',
    highway: 'NH-65 / Piduguralla Corridor',
    image: MEDIA.routeHydGnt,
    defaultTripType: 'oneway',
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
    promoNote: 'Special fixed drop package available directly from Shamshabad Airport & Hyderabad City.',
    cardSummary: 'One-way fixed drop (295 km) • Sedan ₹5,000 | SUV ₹6,000 | Innova ₹8,000 | Crysta ₹8,500.',
    description:
      'Comfortable AC sedans, Ertiga SUVs, and Innova Crystas from Hyderabad and Shamshabad Airport directly to Arundelpet, Lakshmipuram, Brodipet, and Tenali / Guntur.',
  },
  {
    slug: 'guntur-to-hyderabad',
    title: 'Guntur to Hyderabad Cabs',
    eyebrow: 'Fixed Highway Corridor',
    from: 'Guntur',
    to: 'Hyderabad / Shamshabad Airport',
    distanceKm: 295,
    duration: '5 hrs 45 mins',
    highway: 'Via Piduguralla / NH-65',
    image: MEDIA.routeGntHyd,
    defaultTripType: 'oneway',
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
    promoNote: 'Doorstep pickup across Guntur & Tenali with promotional one-way drops from ₹4,999/-.',
    cardSummary: 'One-way fixed drop (295 km) • Sedan ₹5,000 | SUV ₹6,000 | Innova ₹8,000 | Crysta ₹8,500.',
    description:
      'Book reliable Guntur to Hyderabad outstation cabs and early-morning airport drops to RGIA with experienced highway chauffeurs and GPS-tracked cars.',
  },
  {
    slug: 'vijayawada-to-tirupati',
    title: 'Vijayawada to Tirupati Cabs',
    eyebrow: 'Pilgrimage & Highway Route',
    from: 'Vijayawada / Guntur',
    to: 'Tirupati & Tirumala',
    distanceKm: 410,
    duration: '7 hrs 30 mins',
    highway: 'NH-16 / Naidupeta Express',
    image: MEDIA.routeVjaTirupati,
    defaultTripType: 'roundtrip',
    cardSummary: 'One-way & round-trip cab service up to 410 km with ghat-experienced chauffeurs.',
    description:
      'Complete Tirumala Darshan, Padmavathi Ammavari Temple, Kapila Theertham & Srikalahasti pilgrimage cab packages with ghat-certified chauffeurs.',
  },
  {
    slug: 'vijayawada-to-vizag',
    title: 'Vijayawada to Vizag Cabs',
    eyebrow: 'Coastal Corridor Route',
    from: 'Vijayawada',
    to: 'Visakhapatnam (Vizag)',
    distanceKm: 350,
    duration: '6 hrs 45 mins',
    highway: 'NH-16 Coastal Express',
    image: MEDIA.destVizag,
    defaultTripType: 'roundtrip',
    cardSummary: 'One-way & coastal highway round-trip cab service up to 350 km via NH-16.',
    description:
      'Smooth coastal NH-16 highway travel via Eluru and Rajahmundry to RK Beach, Simhachalam, Rushikonda & Araku Valley tours.',
  },
  {
    slug: 'vijayawada-to-chennai',
    title: 'Vijayawada to Chennai Cabs',
    eyebrow: 'Interstate Corridor',
    from: 'Vijayawada / Guntur',
    to: 'Chennai',
    distanceKm: 455,
    duration: '8 hrs 00 mins',
    highway: 'NH-16 Grand Trunk',
    image: MEDIA.fleetSedan,
    defaultTripType: 'roundtrip',
    cardSummary: 'Direct outstation cab service up to 455 km for medical visits & Chennai Airport drops.',
    description:
      'Dedicated outstation cabs from Vijayawada & Guntur to Apollo/MIOT hospitals, IT corridors, and Chennai International Airport.',
  },
  {
    slug: 'vijayawada-to-srisailam',
    title: 'Vijayawada to Srisailam Cabs',
    eyebrow: 'Ghat & Temple Route',
    from: 'Vijayawada / Guntur',
    to: 'Srisailam Mallikarjuna Temple',
    distanceKm: 245,
    duration: '5 hrs 20 mins',
    highway: 'Nallamala Forest Ghat',
    image: MEDIA.routeVjaSrisailam,
    defaultTripType: 'roundtrip',
    cardSummary: 'Scenic Nallamala Ghat round-trip darshan package (245 km) with experienced drivers.',
    description:
      'Family & group cab rentals covering Srisailam Mallikarjuna Swamy Darshan, Sakshi Ganapati, Paladhara Panchadhara & Srisailam Dam.',
  },
  {
    slug: 'vijayawada-to-hyderabad-airport',
    title: 'Vijayawada to Hyderabad Airport Cabs',
    eyebrow: '24/7 RGIA Airport Corridor',
    from: 'Vijayawada',
    to: 'Hyderabad Airport (RGIA)',
    distanceKm: 290,
    duration: '5 hrs 30 mins',
    highway: 'NH-65 / Outer Ring Road (RGIA)',
    image: MEDIA.routeVjaHydAirport,
    defaultTripType: 'oneway',
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
    promoNote: '24/7 flight-timed doorstep pickup across Vijayawada directly to Shamshabad Airport departures.',
    cardSummary: 'Direct RGIA Airport drop (290 km) • Sedan ₹5,000 | SUV ₹6,000 | Innova ₹8,000 | Crysta ₹8,500.',
    description:
      'Punctual doorstep cab pickup across Vijayawada, Benz Circle, Kanuru, and Mangalagiri directly to Shamshabad Rajiv Gandhi International Airport (RGIA) via NH-65 and ORR.',
  },
  {
    slug: 'hyderabad-airport-to-vijayawada',
    title: 'Hyderabad Airport to Vijayawada Cabs',
    eyebrow: '24/7 RGIA Arrival Transfers',
    from: 'Hyderabad Airport (RGIA)',
    to: 'Vijayawada',
    distanceKm: 290,
    duration: '5 hrs 30 mins',
    highway: 'Outer Ring Road / NH-65 Express',
    image: MEDIA.routeHydAirportVja,
    defaultTripType: 'oneway',
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
    promoNote: 'Flight arrival tracking at Shamshabad Airport with ready cab dispatch to Vijayawada.',
    cardSummary: 'Direct RGIA arrival pickup (290 km) • Sedan ₹5,000 | SUV ₹6,000 | Innova ₹8,000 | Crysta ₹8,500.',
    description:
      'Flight-tracked airport pickups at Shamshabad Rajiv Gandhi International Airport (RGIA) directly to anywhere in Vijayawada, Amaravati, and Gannavaram.',
  },
  {
    slug: 'tenali-to-hyderabad',
    title: 'Tenali to Hyderabad Cabs',
    eyebrow: 'One-Way Highway Corridor',
    from: 'Tenali',
    to: 'Hyderabad / Shamshabad Airport',
    distanceKm: 310,
    duration: '6 hrs 00 mins',
    highway: 'Via Guntur / Piduguralla / NH-65',
    image: MEDIA.routeTenaliHyd,
    defaultTripType: 'oneway',
    cardSummary: 'Doorstep Tenali pickup to Hyderabad City & Shamshabad RGIA Airport (~310 km).',
    description:
      'Dedicated AC Sedans, Ertiga SUVs, and Innova Crystas from Tenali directly to Hyderabad, HITEC City, and Shamshabad Airport with experienced highway drivers.',
  },
  {
    slug: 'hyderabad-to-eluru',
    title: 'Hyderabad to Eluru Cabs',
    eyebrow: 'One-Way Coastal Corridor',
    from: 'Hyderabad (City / RGIA)',
    to: 'Eluru',
    distanceKm: 340,
    duration: '6 hrs 30 mins',
    highway: 'NH-65 / Vijayawada / NH-16',
    image: MEDIA.routeHydEluru,
    defaultTripType: 'oneway',
    cardSummary: 'Direct one-way and round-trip cab service from Hyderabad & RGIA Airport to Eluru (~340 km).',
    description:
      'Comfortable point-to-point cabs from Hyderabad and Shamshabad Airport to Eluru, Dwaraka Tirumala, and West Godavari hubs.',
  },
  {
    slug: 'hyderabad-to-rajahmundry',
    title: 'Hyderabad to Rajahmundry Cabs',
    eyebrow: 'Godavari Highway Corridor',
    from: 'Hyderabad (City / RGIA)',
    to: 'Rajahmundry',
    distanceKm: 415,
    duration: '7 hrs 30 mins',
    highway: 'NH-65 / Eluru / NH-16',
    image: MEDIA.routeHydRajahmundry,
    defaultTripType: 'oneway',
    cardSummary: 'One-way & round-trip outstation cabs from Hyderabad directly to Rajahmundry (~415 km).',
    description:
      'Reliable chauffeur-driven cars and SUVs from Hyderabad to Rajahmundry, Kakinada highway, and Godavari temples.',
  },
  {
    slug: 'hyderabad-to-bengaluru',
    title: 'Hyderabad to Bengaluru Cabs',
    eyebrow: 'Interstate Express Corridor',
    from: 'Hyderabad (City / RGIA)',
    to: 'Bengaluru',
    distanceKm: 575,
    duration: '9 hrs 30 mins',
    highway: 'NH-44 Express Highway',
    image: MEDIA.routeHydBengaluru,
    defaultTripType: 'oneway',
    cardSummary: 'Direct NH-44 interstate cabs from Hyderabad to Bengaluru & Kempegowda Airport (~575 km).',
    description:
      'Spacious highway sedans and Innova Crystas for executive travel, IT corridor drops, and family trips from Hyderabad to Bengaluru via NH-44.',
  },
  {
    slug: 'hyderabad-to-srisailam',
    title: 'Hyderabad to Srisailam Cabs',
    eyebrow: 'Nallamala Ghat & Temple Route',
    from: 'Hyderabad',
    to: 'Srisailam Mallikarjuna Temple',
    distanceKm: 215,
    duration: '4 hrs 45 mins',
    highway: 'Srisailam Highway / Nallamala Ghat',
    image: MEDIA.routeHydSrisailam,
    defaultTripType: 'roundtrip',
    cardSummary: 'Direct Hyderabad to Srisailam Mallikarjuna Swamy darshan & dam tour cabs (~215 km).',
    description:
      'Scenic Nallamala forest drive from Hyderabad & RGIA Airport to Srisailam Temple, Sakshi Ganapati, Paladhara Panchadhara, and Srisailam Dam.',
  },
  {
    slug: 'hourly-local-packages',
    title: 'Hourly (4 / 6 / 8 / 10 / 12 hrs) Local Cabs',
    eyebrow: 'City Package Rentals',
    from: 'Vijayawada / Guntur / Amaravati',
    to: 'Local Hourly City Rental',
    distanceKm: 80,
    duration: '4 to 12 Hours',
    highway: 'City Limits (Benz Circle / Guntur / Amaravati)',
    image: MEDIA.destAmaravati,
    defaultTripType: 'local',
    cardSummary: 'Flexible local packages for 4h/40km, 6h/60km, 8h/80km, 10h/100km & 12h/120km.',
    description:
      'Calculate instant city package fares across 4, 6, 8, 10, and 12 hour slabs for weddings, office meetings, Secretariat visits & shopping.',
  },
  {
    slug: 'airport-transfer-cabs',
    title: 'Airport Transfer Cabs (VGA & RGIA)',
    eyebrow: '24/7 Flight-Tracked Drops',
    from: 'Vijayawada / Guntur',
    to: 'Gannavaram (VGA) & Shamshabad (RGIA) Airports',
    distanceKm: 25,
    duration: '30 mins – 5 hrs',
    highway: 'NH-16 / NH-65 Airport Corridors',
    image: MEDIA.fleetEtios,
    defaultTripType: 'oneway',
    cardSummary: 'Punctual 24/7 pickups & drops for Vijayawada (VGA) and Hyderabad (RGIA) Airports.',
    description:
      'Zero flight-delay anxiety with dedicated airport pickups at Gannavaram (VGA) and direct intercity drops to Hyderabad Shamshabad (RGIA).',
  },
];
