import { MEDIA } from '../assets/media';

export interface RouteDeal {
  id: string;
  from: string;
  to: string;
  distanceKm: number;
  duration: string;
  highway: string;
  oneWayStarting: number;
  roundTripStarting: number;
  fixedRates?: {
    sedan: number;
    suv: number;
    innova: number;
    crysta: number;
  };
  highlights: string;
}

export const POPULAR_ROUTES: RouteDeal[] = [
  {
    id: 'vja-hyd',
    from: 'Vijayawada',
    to: 'Hyderabad / Shamshabad Airport',
    distanceKm: 275,
    duration: '5 hrs 15 mins',
    highway: 'NH-65 Express',
    oneWayStarting: 4999,
    roundTripStarting: 6000,
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
    highlights: 'Direct Express NH-65 one-way drops & Shamshabad (RGIA) airport transfers',
  },
  {
    id: 'hyd-vja',
    from: 'Hyderabad',
    to: 'Vijayawada',
    distanceKm: 275,
    duration: '5 hrs 15 mins',
    highway: 'NH-65 Express',
    oneWayStarting: 4999,
    roundTripStarting: 6000,
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
    highlights: 'City, HITEC City & Shamshabad Airport pickup to anywhere in Vijayawada',
  },
  {
    id: 'gnt-hyd',
    from: 'Guntur',
    to: 'Hyderabad',
    distanceKm: 295,
    duration: '5 hrs 45 mins',
    highway: 'Via Piduguralla / NH-65',
    oneWayStarting: 4999,
    roundTripStarting: 6500,
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
    highlights: 'Doorstep pickup across Guntur, Lakshmipuram & Arundelpet to Hyderabad',
  },
  {
    id: 'hyd-gnt',
    from: 'Hyderabad',
    to: 'Guntur',
    distanceKm: 295,
    duration: '5 hrs 45 mins',
    highway: 'NH-65 Corridor',
    oneWayStarting: 4999,
    roundTripStarting: 6500,
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
    highlights: 'Fixed flat rates from Hyderabad & RGIA to Guntur, Tenali & Mangalagiri',
  },
  {
    id: 'vja-tpt',
    from: 'Vijayawada',
    to: 'Tirupati & Tirumala',
    distanceKm: 410,
    duration: '7 hrs 30 mins',
    highway: 'NH-16 / Naidupeta',
    oneWayStarting: 8700,
    roundTripStarting: 10500,
    highlights: 'Vetted ghat chauffeurs • Kapila Theertham & Padmavathi Temple included',
  },
  {
    id: 'vja-vzg',
    from: 'Vijayawada',
    to: 'Visakhapatnam (Vizag)',
    distanceKm: 350,
    duration: '6 hrs 45 mins',
    highway: 'NH-16 Coastal',
    oneWayStarting: 7500,
    roundTripStarting: 9500,
    highlights: 'Smooth coastal highway via Eluru, Rajahmundry & Anakapalli',
  },
  {
    id: 'vja-chn',
    from: 'Vijayawada',
    to: 'Chennai',
    distanceKm: 455,
    duration: '8 hrs 00 mins',
    highway: 'NH-16 Grand Trunk',
    oneWayStarting: 9600,
    roundTripStarting: 12000,
    highlights: 'Medical visits (Apollo/MIOT) & Chennai International Airport drops',
  },
  {
    id: 'vja-srl',
    from: 'Vijayawada / Guntur',
    to: 'Srisailam Mallikarjuna',
    distanceKm: 245,
    duration: '5 hrs 20 mins',
    highway: 'Nallamala Ghat',
    oneWayStarting: 5200,
    roundTripStarting: 6800,
    highlights: 'Scenic tiger reserve drive • Sakshi Ganapati & Srisailam Dam darshan',
  },
];

export const TOUR_HIGHLIGHTS = [
  {
    id: 'tirupati-tour',
    title: 'Vijayawada to Tirupati & Tirumala Darshan',
    duration: '2 Days / 1 Night',
    startingFare: 8700,
    badge: 'Pilgrimage Special',
    image: MEDIA.destTirupati,
    highlights: 'Kapila Theertham • Sri Padmavathi Ammavari Temple • Srikalahasti',
  },
  {
    id: 'srisailam-tour',
    title: 'Vijayawada & Guntur to Srisailam Jyotirlinga',
    duration: '1 or 2 Days',
    startingFare: 5200,
    badge: 'Ghat Expert',
    image: MEDIA.destSrisailam,
    highlights: 'Nallamala Forest • Paladhara Panchadhara • Patala Ganga',
  },
  {
    id: 'vizag-tour',
    title: 'Vizag, Simhachalam & Araku Valley Tour',
    duration: '3 Days / 2 Nights',
    startingFare: 11500,
    badge: 'Coastal & Hill Station',
    image: MEDIA.destVizag,
    highlights: 'Borra Caves • Coffee Plantations • RK Beach • Kailasagiri',
  },
  {
    id: 'amaravati-tour',
    title: 'Amaravati Buddhist Heritage & Capital Tour',
    duration: 'Full Day 8–12 Hrs',
    startingFare: 2200,
    badge: 'Local Heritage',
    image: MEDIA.destAmaravati,
    highlights: 'Dhyana Buddha • Amareswara Temple • Undavalli Caves • Prakasam Barrage',
  },
];

export const HUB_LOCATIONS = [
  'Vijayawada (Benz Circle)',
  'Vijayawada Airport (Gannavaram VGA)',
  'Amaravati Secretariat',
  'Guntur',
  'Tenali',
  'Mangalagiri',
  'Eluru',
  'Machilipatnam',
  'Nuzvid',
  'Hyderabad City',
  'Shamshabad Airport (Hyderabad RGIA)',
  'Tirupati',
  'Srisailam',
  'Visakhapatnam (Vizag)',
  'Rajahmundry',
  'Ongole',
  'Bhimavaram',
  'Tadepalligudem',
  'Tanuku',
  'Bapatla',
  'Gudivada',
  'Chennai',
  'Bengaluru',
] as const;
