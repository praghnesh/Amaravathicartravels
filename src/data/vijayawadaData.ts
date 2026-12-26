import { MEDIA } from '../assets/media';

export interface VijayawadaRouteCardItem {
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

export interface VijayawadaLocalityZone {
  zone: string;
  badge: string;
  areas: string[];
}

export interface VijayawadaTravelPackage {
  id: string;
  badge: string;
  duration: string;
  title: string;
  routeSummary: string;
  idealVehicles: string;
  priceLabel: string;
  image: string;
  tripType: 'local' | 'roundtrip' | 'oneway';
  destination: string;
}

export interface VijayawadaServiceOffering {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  startingFareLabel: string;
  mode: 'local' | 'airport' | 'outstation';
  tripType?: 'oneway' | 'roundtrip';
  pickupDefault: string;
  destinationDefault: string;
}

export interface VijayawadaReviewItem {
  initial: string;
  name: string;
  area: string;
  quote: string;
}

export interface VijayawadaFaqItem {
  q: string;
  a: string;
}

export const VIJAYAWADA_QUICK_PICKUP_TAGS = [
  'Benz Circle, Vijayawada',
  'Gannavaram Airport (VGA)',
  'Vijayawada Railway Station',
  'Kanuru, Vijayawada',
  'Patamata, Vijayawada',
  'Governorpet, Vijayawada',
  'Auto Nagar, Vijayawada',
  'One Town, Vijayawada',
] as const;

export const VIJAYAWADA_LOCALITY_ZONES: VijayawadaLocalityZone[] = [
  {
    zone: 'Central & Commercial Vijayawada',
    badge: '15 Mins Dispatch',
    areas: [
      'Benz Circle (HQ)',
      'MG Road (Bandar Road)',
      'Governorpet',
      'Suryaraopet',
      'Labbipet',
      'Patamata',
      'Mogalrajpuram',
      'Auto Nagar',
    ],
  },
  {
    zone: 'East Vijayawada & NH-16 Airport Belt',
    badge: '20 Mins Dispatch',
    areas: [
      'Kanuru',
      'Poranki',
      'Penamaluru',
      'Tadigadapa',
      'Enikepadu',
      'Nidamanuru',
      'Gannavaram Town',
      'Vijayawada Airport (VGA)',
    ],
  },
  {
    zone: 'West, Old City & Temple Zone',
    badge: '20 Mins Dispatch',
    areas: [
      'One Town',
      'Indrakeeladri Kanaka Durga Temple',
      'Bhavanipuram',
      'Gollapudi',
      'Ibrahimpatnam',
      'Gunadala',
      'Ramavarappadu Ring',
      'Nunna',
    ],
  },
  {
    zone: 'Station, Bus Stand & Riverfront Belt',
    badge: '10–20 Mins Dispatch',
    areas: [
      'Vijayawada Railway Station (BZA)',
      'Pandit Nehru Bus Station (PNBS)',
      'Prakasam Barrage',
      'Krishnalanka',
      'Sithanagaram',
      'Tadepalli',
      'Mangalagiri',
      'Amaravati Capital Axis',
    ],
  },
];

export const VIJAYAWADA_ONLY_ROUTES: VijayawadaRouteCardItem[] = [
  {
    slug: 'vijayawada-to-hyderabad',
    from: 'Vijayawada',
    to: 'Hyderabad',
    landmarkNote: 'Benz Circle Pickup | NH-65 Express',
    distanceLabel: '~275 km',
    durationLabel: '5 – 6 hours',
    startingFare: 4999,
    image: MEDIA.routeVjaHydOneway,
    isBannerPoster: true,
  },
  {
    slug: 'vijayawada-to-hyderabad-airport',
    from: 'Vijayawada',
    to: 'Hyderabad Airport',
    landmarkNote: 'All Vijayawada Areas to RGIA Airport',
    distanceLabel: '~290 km',
    durationLabel: '5 – 6 hours',
    startingFare: 5000,
    image: MEDIA.routeVjaHydAirport,
    isBannerPoster: true,
  },
  {
    slug: 'vijayawada-to-srisailam',
    from: 'Vijayawada',
    to: 'Srisailam',
    landmarkNote: 'Vijayawada Doorstep | Mallikarjuna Temple',
    distanceLabel: '~245 km',
    durationLabel: '5 – 6 hours',
    startingFare: 5200,
    image: MEDIA.routeVjaSrisailam,
    isBannerPoster: true,
  },
  {
    slug: 'vijayawada-to-tirupati',
    from: 'Vijayawada',
    to: 'Tirupati & Tirumala',
    landmarkNote: 'Vijayawada Pickup | Tirumala Ghat',
    distanceLabel: '~410 km',
    durationLabel: '7 – 8 hours',
    startingFare: 8700,
    image: MEDIA.routeVjaTirupati,
    isBannerPoster: true,
  },
  {
    slug: 'vijayawada-to-vizag',
    from: 'Vijayawada',
    to: 'Vizag',
    landmarkNote: 'Vijayawada to RK Beach | NH-16',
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
    landmarkNote: 'Vijayawada to Apollo & Chennai Airport',
    distanceLabel: '~455 km',
    durationLabel: '8 hours',
    startingFare: 9600,
    image: MEDIA.fleetSedan,
    isBannerPoster: false,
  },
  {
    slug: 'airport-transfer-cabs',
    from: 'Vijayawada',
    to: 'Airports (VGA / RGIA)',
    landmarkNote: '24/7 Vijayawada Airport Transfers',
    distanceLabel: '~25 km',
    durationLabel: '30 mins – 5 hrs',
    startingFare: 800,
    image: MEDIA.destVijayawadaAirport,
    isBannerPoster: false,
  },
  {
    slug: 'hourly-local-packages',
    from: 'Vijayawada',
    to: 'Local City',
    landmarkNote: 'Benz Circle | Kanuru | Patamata | One Town',
    distanceLabel: '40 – 120 km',
    durationLabel: '4 – 12 hours',
    startingFare: 1300,
    image: MEDIA.destVijayawadaDurga,
    isBannerPoster: false,
  },
];

export const VIJAYAWADA_TRAVEL_PACKAGES: VijayawadaTravelPackage[] = [
  {
    id: 'vja-city-darshan',
    badge: 'Local Sightseeing',
    duration: '8 Hrs / 12 Hrs Day Tour',
    title: 'Vijayawada Kanaka Durga Temple & City Darshan',
    routeSummary:
      'Indrakeeladri Kanaka Durga Temple • Prakasam Barrage • Undavalli Caves • Bhavani Island • Mogalrajpuram',
    idealVehicles: 'Swift Dzire, Etios, Ertiga & Innova Crysta',
    priceLabel: 'From ₹2,200 (8h/80km Sedan)',
    image: MEDIA.destVijayawadaDurga,
    tripType: 'local',
    destination: 'Vijayawada Local Sightseeing & Kanaka Durga Temple',
  },
  {
    id: 'vja-amaravati-kondapalli',
    badge: 'Heritage & Temple',
    duration: 'Full Day 8–10 Hrs',
    title: 'Vijayawada to Amaravati, Mangalagiri & Kondapalli Fort',
    routeSummary:
      'Amareswara Swamy Temple • Dhyana Buddha Statue • Panakala Narasimha Mangalagiri • Kondapalli Toys & Fort',
    idealVehicles: 'AC Sedan, 7-Seater Innova & 16-Seater Urbania',
    priceLabel: 'From ₹13/km + driver batta',
    image: MEDIA.destAmaravati,
    tripType: 'roundtrip',
    destination: 'Amaravati Stupa, Mangalagiri & Kondapalli Fort',
  },
  {
    id: 'vja-tirupati-yatra',
    badge: 'Pilgrimage Special',
    duration: '2 Days / 1 Night',
    title: 'Vijayawada to Tirupati & Tirumala Family Tour',
    routeSummary:
      'Doorstep pickup in Vijayawada • Tirumala Balaji Ghat • Sri Padmavathi Temple • Kapila Theertham & Srikalahasti',
    idealVehicles: 'Etios, Innova Crysta & Force Tempo Traveller',
    priceLabel: 'Packages from ₹8,700',
    image: MEDIA.destTirupati,
    tripType: 'roundtrip',
    destination: 'Tirupati & Tirumala',
  },
  {
    id: 'vja-srisailam-yatra',
    badge: 'Jyotirlinga Tour',
    duration: '1 or 2 Days',
    title: 'Vijayawada to Srisailam Mallikarjuna Swamy Tour',
    routeSummary:
      'Nallamala Tiger Reserve Ghat Drive • Mallikarjuna Swamy Darshan • Sakshi Ganapati • Srisailam Dam',
    idealVehicles: 'Ertiga, Toyota Innova & 17-Seater Tempo Traveller',
    priceLabel: 'Packages from ₹5,200',
    image: MEDIA.destSrisailam,
    tripType: 'roundtrip',
    destination: 'Srisailam Mallikarjuna Temple',
  },
  {
    id: 'vja-vizag-araku',
    badge: 'Coastal & Hills',
    duration: '3 Days / 2 Nights',
    title: 'Vijayawada to Vizag, Simhachalam & Araku Valley',
    routeSummary:
      'Annavaram & Simhachalam Temples • RK Beach • Kailasagiri • Borra Caves & Araku Coffee Estates',
    idealVehicles: 'Innova Crysta, Force Urbania & 26-Seater Mini Bus',
    priceLabel: 'From ₹18/km (Innova) / ₹30/km (Urbania)',
    image: MEDIA.destVizag,
    tripType: 'roundtrip',
    destination: 'Visakhapatnam & Araku Valley',
  },
  {
    id: 'vja-wedding-coaches',
    badge: 'Events & Marriages',
    duration: 'Half-Day to Multi-Day',
    title: 'Vijayawada Wedding Guest Shuttles & Group Coaches',
    routeSummary:
      'VIP bridal Innova Crysta, 16-Seater Force Urbania, 24-Seater Mini Bus & 40-Seater AC Sleeper across Vijayawada venues',
    idealVehicles: 'Innova Crysta • Force Urbania • Mini Bus • 40-Seater',
    priceLabel: 'Custom function hall & BZA pickup quotes',
    image: MEDIA.destVijayawadaWedding,
    tripType: 'roundtrip',
    destination: 'Vijayawada Marriage Hall & Guest Shuttles',
  },
];

export const VIJAYAWADA_CAR_SERVICE_OFFERINGS: VijayawadaServiceOffering[] = [
  {
    id: 'vja-airport-vga',
    badge: 'Airport Taxi',
    title: 'Gannavaram (Vijayawada VGA) Airport 24/7 Taxi',
    description:
      'Zero waiting at Gannavaram Airport arrivals or guaranteed on-time morning departure drops from any home or hotel in Vijayawada.',
    highlights: [
      'Swift Dzire / Etios Sedan drop at ₹800',
      'Maruti Ertiga 6-Seater at ₹1,200 | Crysta at ₹1,700',
      'Live flight tracking with driver details 1 hr before pickup',
    ],
    startingFareLabel: 'From ₹800',
    mode: 'airport',
    tripType: 'oneway',
    pickupDefault: 'Vijayawada Airport (Gannavaram VGA)',
    destinationDefault: 'Benz Circle, Vijayawada',
  },
  {
    id: 'vja-railway-pnbs',
    badge: 'Station Pickup',
    title: 'Vijayawada Railway Station (BZA) & PNBS Cabs',
    description:
      'Direct pickup coordination outside Vijayawada Junction East/West entrances and Pandit Nehru Bus Station for families carrying heavy luggage.',
    highlights: [
      'Early 4 AM & late-night train arrival pickups',
      'Etios 592L big-boot & Ertiga / Innova options ready',
      'Fixed transparent local drop or outstation connection',
    ],
    startingFareLabel: '24/7 Dispatch',
    mode: 'local',
    pickupDefault: 'Vijayawada Railway Station (BZA)',
    destinationDefault: 'Kanuru / Patamata / Benz Circle',
  },
  {
    id: 'vja-hourly-taxi',
    badge: 'Hourly Packages',
    title: 'Vijayawada Local Hourly Car Taxi (4h – 12h)',
    description:
      'Keep an AC car & uniform chauffeur exclusively at your disposal for multiple stops inside Vijayawada — shopping, bank work, or temple visits.',
    highlights: [
      'Flexible 4h/40km, 6h/60km, 8h/80km, 10h/100km & 12h/120km slabs',
      'AC Sedan starts at ₹1,300 (4h) and ₹2,200 (8h)',
      'Zero surge pricing or app cancellation stress',
    ],
    startingFareLabel: 'From ₹1,300',
    mode: 'local',
    pickupDefault: 'Benz Circle, Vijayawada',
    destinationDefault: 'Vijayawada Local Hourly Package',
  },
  {
    id: 'vja-corporate-industrial',
    badge: 'Business & IT',
    title: 'Auto Nagar, Kondapalli IDA & Corporate Car Service',
    description:
      'Dedicated GST-ready monthly taxi services and daily delegate transfers for Auto Nagar, Kondapalli Industrial Park, Enikepadu & Tadepalli offices.',
    highlights: [
      'Executive Sedans & Innova Crysta Captain-seat cabs',
      'Uniformed English/Telugu-speaking chauffeurs',
      'GST invoicing and recurring monthly retainer plans',
    ],
    startingFareLabel: 'Corporate Plans',
    mode: 'local',
    pickupDefault: 'Auto Nagar, Vijayawada',
    destinationDefault: 'MG Road / Kondapalli IDA, Vijayawada',
  },
  {
    id: 'vja-hospital-family',
    badge: 'Medical & Senior Care',
    title: 'Hospital Visits & Senior-Friendly Vijayawada Cabs',
    description:
      'Patient, punctual cabs for doctor appointments across Ramesh Hospitals, Manipal, KIMS, Andhra Hospitals & NTR Health University areas.',
    highlights: [
      'Wait-and-return hourly bookings with courteous drivers',
      'Clean sanitized AC cabins with low step-in Sedans/SUVs',
      'Direct phone support with our Benz Circle desk',
    ],
    startingFareLabel: 'From ₹1,300',
    mode: 'local',
    pickupDefault: 'Suryaraopet / Patamata, Vijayawada',
    destinationDefault: 'Ramesh / Manipal / Andhra Hospitals',
  },
  {
    id: 'vja-express-outstation',
    badge: 'Highway Taxi',
    title: 'Instant Vijayawada Highway & Airport Drop Taxi',
    description:
      'Direct point-to-point highway taxis leaving Vijayawada immediately to Hyderabad City, Shamshabad Airport (RGIA), Eluru, Rajahmundry & Tirupati.',
    highlights: [
      'Vijayawada → Hyderabad one-way Sedan from ₹4,999',
      'Vijayawada → Shamshabad RGIA Airport from ₹5,000',
      'Verified highway drivers stationed at Benz Circle 24/7',
    ],
    startingFareLabel: 'From ₹13/km',
    mode: 'outstation',
    tripType: 'oneway',
    pickupDefault: 'Vijayawada',
    destinationDefault: 'Hyderabad / RGIA Airport',
  },
];

export const VIJAYAWADA_TRAVELS_REVIEWS: VijayawadaReviewItem[] = [
  {
    initial: 'K',
    name: 'Karthik Reddy',
    area: 'Patamata, Vijayawada',
    quote:
      '"Booked an Innova Crysta from Patamata for our Vijayawada to Tirupati family darshan. Driver was punctual at 5 AM and very polite through the ghat trip."',
  },
  {
    initial: 'L',
    name: 'Lakshmi Narayana',
    area: 'Kanuru, Vijayawada',
    quote:
      '"Hired their 16-seater Force Urbania in Vijayawada for my daughter’s wedding guests from BZA railway station to Kanuru function hall. Neat AC and fair billing."',
  },
  {
    initial: 'M',
    name: 'Madhavi Latha',
    area: 'Governorpet, Vijayawada',
    quote:
      '"Took an 8-hour local Vijayawada car travel package for Kanaka Durga temple, Undavalli caves, and Amaravati tour. Smooth coordination from Benz Circle office."',
  },
];

export const VIJAYAWADA_TAXI_REVIEWS: VijayawadaReviewItem[] = [
  {
    initial: 'V',
    name: 'Venkateswara Rao',
    area: 'Benz Circle, Vijayawada',
    quote:
      '"My reliable Vijayawada car taxi for every Gannavaram Airport (VGA) flight. Driver reached Benz Circle 10 minutes early at 4:45 AM with a clean Etios."',
  },
  {
    initial: 'S',
    name: 'Sirisha Devi',
    area: 'Auto Nagar, Vijayawada',
    quote:
      '"Used Amaravathi Vijayawada Taxi Services for corporate client visits between Auto Nagar, MG Road and Kondapalli IDA. Zero surge fees and exact hourly billing."',
  },
  {
    initial: 'P',
    name: 'Prasad Kumar',
    area: 'Bhavanipuram, Vijayawada',
    quote:
      '"Instant taxi confirmation on WhatsApp when our train arrived late at Vijayawada Railway Station. Dropped us safely in Bhavanipuram within 25 minutes."',
  },
];

export const VIJAYAWADA_TRAVELS_FAQS: VijayawadaFaqItem[] = [
  {
    q: 'Where is Amaravathi Car Travels located in Vijayawada?',
    a: 'Our dispatch head office is located at Benz Circle, MG Road, Vijayawada (520010). From here we send cars within 15–20 minutes across Kanuru, Patamata, Governorpet, Auto Nagar, One Town, Bhavanipuram, Gunadala and Gannavaram.',
  },
  {
    q: 'Which outstation destinations are most popular from Vijayawada?',
    a: 'Our busiest departures from Vijayawada are Vijayawada to Hyderabad & Shamshabad Airport (275–290 km), Tirupati & Tirumala pilgrimage tours, Srisailam Mallikarjuna Darshan, Visakhapatnam (Vizag), Rajahmundry, and Chennai.',
  },
  {
    q: 'Can we book a car from Vijayawada for Kanaka Durga Temple & Amaravati local sightseeing?',
    a: 'Yes! Our Vijayawada Darshan & Amaravati tour packages cover Indrakeeladri Kanaka Durga Temple, Prakasam Barrage, Undavalli Caves, Bhavani Island, Mangalagiri Temple, and Amaravati Stupa with flexible 8h or 12h cars.',
  },
  {
    q: 'Do you provide Force Urbania, Tempo Traveller & buses for weddings in Vijayawada?',
    a: 'Yes, we operate 12 & 16-Seater Force Urbania VIP Coaches, 12 & 17-Seater AC Tempo Travellers, 20–26 Seater Mini Buses, and 40-Seater Luxury Buses tailored for Vijayawada marriage halls, guest station pickups, and family yatras.',
  },
  {
    q: 'What are the fixed fares for Vijayawada to Hyderabad travels?',
    a: 'One-way drops from anywhere in Vijayawada to Hyderabad or Shamshabad Airport (RGIA) cost ₹5,000 for Sedan (promotional slots starting ₹4,999), ₹6,000 for Ertiga SUV, ₹8,000 for Toyota Innova, and ₹8,500 for Innova Crysta, excluding FASTag tolls.',
  },
  {
    q: 'How do I confirm a car travel booking from Vijayawada?',
    a: 'Submit your Vijayawada pickup area, destination, date and time on this page or message +91 93935 91444 on WhatsApp. Our Benz Circle team replies immediately with vehicle photos, final fare and driver details.',
  },
];

export const VIJAYAWADA_TAXI_FAQS: VijayawadaFaqItem[] = [
  {
    q: 'How fast can I get a car taxi in Vijayawada?',
    a: 'Because our vehicles are stationed at Benz Circle, Patamata, Kanuru and Gannavaram zones, local pickups across central and east Vijayawada typically arrive within 15 to 25 minutes.',
  },
  {
    q: 'What are your Vijayawada to Gannavaram Airport (VGA) taxi fares?',
    a: 'Dedicated airport transfers between Vijayawada city and Gannavaram Airport (VGA) start at ₹800 for a Swift Dzire / Toyota Etios Sedan, ₹1,200 for Maruti Ertiga, ₹1,500 for Toyota Innova, and ₹1,700 for Innova Crysta.',
  },
  {
    q: 'What local hourly car service slabs are available inside Vijayawada?',
    a: 'Choose from 5 transparent hourly slabs inside Vijayawada: 4 Hrs / 40 Km (from ₹1,300), 6 Hrs / 60 Km (from ₹1,750), 8 Hrs / 80 Km (from ₹2,200), 10 Hrs / 100 Km (from ₹2,650), and 12 Hrs / 120 Km (from ₹3,100).',
  },
  {
    q: 'Do you charge surge pricing or cancel early-morning Vijayawada cab bookings?',
    a: 'Never. Unlike app aggregators, once our Benz Circle dispatch desk confirms your booking, the tariff stays fixed and a dedicated chauffeur is assigned with phone number 1 hour prior — even at 3 AM or 4 AM.',
  },
  {
    q: 'Are corporate taxi services available for Auto Nagar, Kondapalli & Tadepalli offices?',
    a: 'Yes, we provide daily corporate delegate cabs, hotel transfers (Novotel, Fortune Murali, Lemon Tree), and monthly chauffeur taxi services across Auto Nagar, Kondapalli IDA, Enikepadu, Tadepalli and Mangalagiri AIIMS.',
  },
  {
    q: 'How are extra km or extra hours billed on Vijayawada local taxis?',
    a: 'For Sedans (Dzire/Etios), extra usage beyond your selected Vijayawada slab is billed transparently at ₹13/km and ₹200/hr. Ertiga is ₹16/km + ₹250/hr, and Innova Crysta is ₹20/km + ₹350/hr.',
  },
];
