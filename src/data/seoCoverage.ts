export interface SeoNavItem {
  label: string;
  to: '/outstation-cabs' | '/airport-cabs' | '/hourly-rentals' | '/fleet' | '/tour-packages';
  pickup?: string;
  destination?: string;
  vehicleId?: string;
  tripType?: 'oneway' | 'roundtrip';
}

export const CITY_TAXI_KEYWORDS: SeoNavItem[] = [
  { label: 'Best Car Travels in Vijayawada', to: '/outstation-cabs', pickup: 'Vijayawada' },
  { label: 'Vijayawada Taxi Service & Cab Booking', to: '/outstation-cabs', pickup: 'Vijayawada' },
  { label: 'Vijayawada Tours and Travels', to: '/tour-packages', pickup: 'Vijayawada' },
  { label: 'Cab Service in Vijayawada', to: '/hourly-rentals', pickup: 'Vijayawada' },
  { label: 'Cabs for Vijayawada & Taxi from Vijayawada', to: '/outstation-cabs', pickup: 'Vijayawada' },
  { label: 'Car Travels in Guntur & Taxi Service Guntur', to: '/outstation-cabs', pickup: 'Guntur' },
  { label: 'Taxi from Guntur (24/7 Dispatch)', to: '/outstation-cabs', pickup: 'Guntur' },
  { label: 'Car Travels in Tenali & Taxi Service Tenali', to: '/outstation-cabs', pickup: 'Tenali' },
  { label: 'Car Travels in Eluru', to: '/outstation-cabs', pickup: 'Eluru' },
  { label: 'Machilipatnam Car Travels & Taxi Service', to: '/outstation-cabs', pickup: 'Machilipatnam' },
  { label: 'Nuzvid (Nuzivid) Car Travels', to: '/outstation-cabs', pickup: 'Nuzvid' },
  { label: 'Hyderabad Car Travels & Taxi Service', to: '/outstation-cabs', pickup: 'Hyderabad' },
  { label: 'Cab Service in Hyderabad', to: '/outstation-cabs', pickup: 'Hyderabad' },
  { label: 'Corporate Cab Booking & Executive Travel', to: '/hourly-rentals', pickup: 'Vijayawada' },
  { label: 'Car Travels Near Me • Taxi Service Near Me', to: '/outstation-cabs', pickup: 'Amaravati / Vijayawada' },
  { label: 'Cab Booking Near Me (Instant Dispatch)', to: '/outstation-cabs', pickup: 'Amaravati / Vijayawada' },
];

export const AIRPORT_SEO_KEYWORDS: SeoNavItem[] = [
  { label: 'Vijayawada Airport Cabs (Gannavaram VGA)', to: '/airport-cabs', pickup: 'Vijayawada' },
  { label: 'Vijayawada Airport Car Travels', to: '/airport-cabs', pickup: 'Vijayawada' },
  { label: 'Vijayawada Airport Taxi Service', to: '/airport-cabs', pickup: 'Guntur' },
  { label: 'Hyderabad Airport Cabs (RGIA)', to: '/airport-cabs', pickup: 'Hyderabad' },
  { label: 'Hyderabad Airport Car Travels', to: '/airport-cabs', pickup: 'Hyderabad' },
  { label: 'Hyderabad Airport Taxi Service & Rental Cars', to: '/airport-cabs', pickup: 'Hyderabad' },
  { label: 'Shamshabad Airport Cabs', to: '/airport-cabs', pickup: 'Hyderabad' },
  { label: 'Shamshabad Airport Taxi Service & Cab Booking', to: '/airport-cabs', pickup: 'Hyderabad' },
];

export const FLEET_RENTAL_SEO_KEYWORDS: SeoNavItem[] = [
  { label: 'Innova Taxi Service & Rental', to: '/fleet', vehicleId: 'toyota-innova' },
  { label: 'Innova Crysta Taxi Service & Rental Service', to: '/fleet', vehicleId: 'innova-crysta' },
  { label: '7 Seater Luxury Vehicles (Innova & Crysta)', to: '/fleet', vehicleId: 'innova-crysta' },
  { label: 'Luxury Car Rentals Vijayawada & Near Me', to: '/fleet', vehicleId: 'innova-crysta' },
  { label: 'Vijayawada Luxury Vehicles', to: '/fleet', vehicleId: 'innova-crysta' },
  { label: 'Tempo Traveller Vijayawada & Hire', to: '/fleet', vehicleId: 'tempo-traveller' },
  { label: 'Force Urbania (Urbaniya) Tempo Traveller', to: '/fleet', vehicleId: 'force-urbania' },
  { label: 'Urbania 16 Seater Rental Vijayawada', to: '/fleet', vehicleId: 'force-urbania' },
  { label: '12 Seater Force Urbania (Sarvaniya / VIP)', to: '/fleet', vehicleId: 'force-urbania' },
  { label: 'Mini Bus Service Vijayawada & 24 Seater Mini Bus', to: '/fleet', vehicleId: 'mini-bus' },
  { label: 'Bus Rental for Vijayawada Local Travel', to: '/hourly-rentals', vehicleId: 'mini-bus' },
  { label: '40 Seater Luxury AC Bus & Sleeper Coach', to: '/fleet', vehicleId: 'luxury-bus-40' },
];

export const HYDERABAD_CORRIDOR_ROUTES: SeoNavItem[] = [
  { label: 'Hyderabad to Vijayawada Taxi Service & Cabs', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Vijayawada', tripType: 'oneway' },
  { label: 'Vijayawada to Hyderabad Cab & Taxi', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Hyderabad', tripType: 'oneway' },
  { label: 'Hyderabad to Guntur Cab & Taxi Service', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Guntur', tripType: 'oneway' },
  { label: 'Guntur to Hyderabad Cab & Cabs', to: '/outstation-cabs', pickup: 'Guntur', destination: 'Hyderabad', tripType: 'oneway' },
  { label: 'Hyderabad to Bengaluru Cabs & Taxi', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Bengaluru', tripType: 'oneway' },
  { label: 'Hyderabad to Tirupati Cabs & Taxi', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Tirupati', tripType: 'oneway' },
  { label: 'Hyderabad to Chennai Cabs', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Chennai', tripType: 'oneway' },
  { label: 'Chennai to Hyderabad Taxi & Cab', to: '/outstation-cabs', pickup: 'Chennai', destination: 'Hyderabad', tripType: 'oneway' },
  { label: 'Hyderabad to Rajahmundry Cab & Taxi', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Rajahmundry', tripType: 'oneway' },
  { label: 'Hyderabad to Eluru Cab & Taxi', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Eluru', tripType: 'oneway' },
  { label: 'Hyderabad to Tenali Cab & Taxi', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Tenali', tripType: 'oneway' },
  { label: 'Hyderabad to Bapatla Cab & Taxi', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Bapatla', tripType: 'oneway' },
  { label: 'Hyderabad to Ongole Taxi & Cab', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Ongole', tripType: 'oneway' },
  { label: 'Hyderabad to Tanuku Cabs', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Tanuku', tripType: 'oneway' },
  { label: 'Hyderabad to Tadepalligudem Cabs', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Tadepalligudem', tripType: 'oneway' },
  { label: 'Hyderabad to Machilipatnam Cabs', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Machilipatnam', tripType: 'oneway' },
  { label: 'Hyderabad to Gudivada Cabs', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Gudivada', tripType: 'oneway' },
  { label: 'Hyderabad to Srisailam Cabs', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Srisailam', tripType: 'roundtrip' },
];

export const VIJAYAWADA_CORRIDOR_ROUTES: SeoNavItem[] = [
  { label: 'Vijayawada to Tirupati Cab, Cabs & Taxi', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Tirupati', tripType: 'oneway' },
  { label: 'Tirupati to Vijayawada Cabs', to: '/outstation-cabs', pickup: 'Tirupati', destination: 'Vijayawada', tripType: 'oneway' },
  { label: 'Vijayawada to Chennai Cab, Taxi & Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Chennai', tripType: 'oneway' },
  { label: 'Vijayawada to Rajahmundry Cab & Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Rajahmundry', tripType: 'oneway' },
  { label: 'Vijayawada to Ongole Taxi & Cab', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Ongole', tripType: 'oneway' },
  { label: 'Ongole to Vijayawada Cabs', to: '/outstation-cabs', pickup: 'Ongole', destination: 'Vijayawada', tripType: 'oneway' },
  { label: 'Vijayawada to Bhimavaram Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Bhimavaram', tripType: 'oneway' },
  { label: 'Vijayawada to Eluru Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Eluru', tripType: 'oneway' },
  { label: 'Vijayawada to Tadepalligudem Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Tadepalligudem', tripType: 'oneway' },
  { label: 'Vijayawada to Tanuku Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Tanuku', tripType: 'oneway' },
  { label: 'Vijayawada to Srisailam Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Srisailam', tripType: 'roundtrip' },
];
