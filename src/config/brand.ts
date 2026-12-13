import { MEDIA } from '../assets/media';

export const BRAND = {
  name: 'Amaravathi Car Travels',
  shortName: 'AMARAVATHI',
  tagline: 'Drive with Trust',
  heroSubtitle:
    'Owner-operated outstation, airport & local cab service with GPS-tracked cars, verified drivers and transparent fares.',
  hubTagline: 'Vijayawada • Amaravati • Guntur • Hyderabad',
  foundedYear: 2014,
  yearsExperience: '12+',
  happyTravelers: '18,000+',
  verifiedVehicles: '50+',
  rating: '4.9 / 5',
  phoneDisplay: '+91 93935 91444',
  phoneRaw: '+919393591444',
  phoneDigitsZero: '09393591444',
  whatsappNumber: '919393591444',
  email: 'bookings@amaravathicartravels.in',
  website: 'https://amaravathicartravels.in',
  logo: MEDIA.logo,
  heroBg: MEDIA.heroBg,
  headOffice: {
    title: 'Vijayawada Head Office (Benz Circle)',
    address: 'Benz Circle, MG Road, Vijayawada, Andhra Pradesh 520010',
    hours: 'Open 24/7 • Monday to Sunday',
  },
  localZones: [
    'Benz Circle',
    'Kanuru',
    'Patamata',
    'Governorpet',
    'Vijayawada Railway Station',
    'Gannavaram Airport (VGA)',
    'Mangalagiri',
    'Amaravati Secretariat',
    'Guntur',
    'Tenali',
  ],
  serviceCities: [
    'Vijayawada',
    'Amaravati',
    'Guntur',
    'Tenali',
    'Eluru',
    'Machilipatnam',
    'Nuzvid',
    'Mangalagiri',
    'Gannavaram Airport (VGA)',
    'Hyderabad',
    'Shamshabad Airport (RGIA)',
    'Ongole',
    'Rajahmundry',
    'Bhimavaram',
    'Tadepalligudem',
    'Tanuku',
    'Bapatla',
    'Gudivada',
    'Tirupati',
    'Srisailam',
    'Visakhapatnam',
    'Chennai',
    'Bengaluru',
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
