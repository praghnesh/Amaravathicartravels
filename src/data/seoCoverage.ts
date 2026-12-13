export interface SeoNavItem {
  label: string;
  to: '/outstation-cabs' | '/airport-cabs' | '/local-rentals' | '/fleet' | '/bus-and-mini-bus';
  pickup?: string;
  destination?: string;
  vehicleId?: string;
  tripType?: 'oneway' | 'roundtrip';
}

export const CITY_TAXI_KEYWORDS: SeoNavItem[] = [
  { label: 'Car Travels in Vijayawada', to: '/outstation-cabs', pickup: 'Vijayawada' },
  { label: 'Best Car Travels in Vijayawada', to: '/outstation-cabs', pickup: 'Vijayawada' },
  { label: 'Vijayawada Taxi Service & Cab Booking', to: '/outstation-cabs', pickup: 'Vijayawada' },
  { label: 'Vijayawada Tours and Travels', to: '/outstation-cabs', pickup: 'Vijayawada' },
  { label: 'Cab Service in Vijayawada', to: '/local-rentals', pickup: 'Vijayawada' },
  { label: 'Cabs for Vijayawada & Taxi from Vijayawada', to: '/outstation-cabs', pickup: 'Vijayawada' },
  { label: 'Car Travels in Guntur & Guntur Car Travels', to: '/outstation-cabs', pickup: 'Guntur' },
  { label: 'Taxi Service in Guntur & Taxi from Guntur', to: '/outstation-cabs', pickup: 'Guntur' },
  { label: 'Car Travels in Tenali & Taxi Service Tenali', to: '/outstation-cabs', pickup: 'Tenali' },
  { label: 'Car Travels in Eluru', to: '/outstation-cabs', pickup: 'Eluru' },
  { label: 'Machilipatnam Car Travels & Taxi Service', to: '/outstation-cabs', pickup: 'Machilipatnam' },
  { label: 'Nuzvid (Nuzivid) Car Travels', to: '/outstation-cabs', pickup: 'Nuzvid' },
  { label: 'Hyderabad Car Travels & Hyderabad Taxi Service', to: '/outstation-cabs', pickup: 'Hyderabad' },
  { label: 'Cab Service Hyderabad', to: '/outstation-cabs', pickup: 'Hyderabad' },
  { label: 'Corporate Cab Booking', to: '/local-rentals', pickup: 'Vijayawada' },
  { label: 'Car Travels Near Me • Taxi Service Near Me', to: '/outstation-cabs', pickup: 'Vijayawada' },
  { label: 'Cab Booking Near Me', to: '/outstation-cabs', pickup: 'Vijayawada' },
];

export const AIRPORT_SEO_KEYWORDS: SeoNavItem[] = [
  { label: 'Vijayawada Airport Cabs (VGA)', to: '/airport-cabs', pickup: 'Vijayawada' },
  { label: 'Vijayawada Airport Car Travels', to: '/airport-cabs', pickup: 'Vijayawada' },
  { label: 'Vijayawada Airport Taxi Service', to: '/airport-cabs', pickup: 'Guntur' },
  { label: 'Hyderabad Airport Cabs', to: '/airport-cabs', pickup: 'Hyderabad' },
  { label: 'Hyderabad Airport Car Travels', to: '/airport-cabs', pickup: 'Hyderabad' },
  { label: 'Hyderabad Airport Taxi Service & Rental Cars', to: '/airport-cabs', pickup: 'Hyderabad' },
  { label: 'Shamshabad Airport Cabs', to: '/airport-cabs', pickup: 'Hyderabad' },
  { label: 'Shamshabad Airport Taxi Service & Cab Booking', to: '/airport-cabs', pickup: 'Hyderabad' },
];

export const FLEET_RENTAL_SEO_KEYWORDS: SeoNavItem[] = [
  { label: 'Innova Taxi Service & Innova Taxi Rental', to: '/fleet', vehicleId: 'toyota-innova' },
  { label: 'Innova Crysta Taxi & Rental Service', to: '/fleet', vehicleId: 'innova-crysta' },
  { label: '7 Seater Luxury Vehicles', to: '/fleet', vehicleId: 'innova-crysta' },
  { label: 'Luxury Car Rentals Vijayawada & Luxury Cars Near Me', to: '/fleet', vehicleId: 'innova-crysta' },
  { label: 'Vijayawada Luxury Vehicles', to: '/fleet', vehicleId: 'innova-crysta' },
  { label: 'Tempo Traveller Vijayawada & Hire', to: '/bus-and-mini-bus', vehicleId: 'tempo-traveller' },
  { label: 'Force Urbania (Urbaniya) Tempo Traveller', to: '/bus-and-mini-bus', vehicleId: 'force-urbania' },
  { label: 'Urbania 16 Seater Rental Vijayawada', to: '/bus-and-mini-bus', vehicleId: 'force-urbania' },
  { label: '12 Seater Force Urbania', to: '/bus-and-mini-bus', vehicleId: 'force-urbania' },
  { label: 'Mini Bus Service Vijayawada & 24 Seater Mini Bus', to: '/bus-and-mini-bus', vehicleId: 'mini-bus' },
  { label: 'Bus Rental for Vijayawada Local Travel', to: '/bus-and-mini-bus', vehicleId: 'mini-bus' },
  { label: '40 Seater AC Luxury & Sleeper Bus', to: '/bus-and-mini-bus', vehicleId: 'luxury-bus-40' },
];

export const INTERCITY_ROUTE_KEYWORDS: SeoNavItem[] = [
  { label: 'Hyderabad to Vijayawada Taxi Service & Cabs', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Vijayawada', tripType: 'oneway' },
  { label: 'Vijayawada to Hyderabad Cab & Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Hyderabad', tripType: 'oneway' },
  { label: 'Guntur to Hyderabad Taxi & Cabs', to: '/outstation-cabs', pickup: 'Guntur', destination: 'Hyderabad', tripType: 'oneway' },
  { label: 'Hyderabad to Guntur Cab & Taxi', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Guntur', tripType: 'oneway' },
  { label: 'Hyderabad to Bengaluru Cabs & Taxi', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Bengaluru', tripType: 'oneway' },
  { label: 'Hyderabad to Tirupati Cabs & Taxi', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Tirupati', tripType: 'oneway' },
  { label: 'Hyderabad to Chennai Cabs', to: '/outstation-cabs', pickup: 'Hyderabad', destination: 'Chennai', tripType: 'oneway' },
  { label: 'Chennai to Hyderabad Taxi & Cab', to: '/outstation-cabs', pickup: 'Chennai', destination: 'Hyderabad', tripType: 'oneway' },
  { label: 'Vijayawada to Ongole Taxi & Cab', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Ongole', tripType: 'oneway' },
  { label: 'Ongole to Vijayawada Cabs', to: '/outstation-cabs', pickup: 'Ongole', destination: 'Vijayawada', tripType: 'oneway' },
  { label: 'Vijayawada to Rajahmundry Cab & Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Rajahmundry', tripType: 'oneway' },
  { label: 'Vijayawada to Tirupati Cab, Cabs & Taxi', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Tirupati', tripType: 'oneway' },
  { label: 'Tirupati to Vijayawada Cabs', to: '/outstation-cabs', pickup: 'Tirupati', destination: 'Vijayawada', tripType: 'oneway' },
  { label: 'Vijayawada to Chennai Cab & Taxi', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Chennai', tripType: 'oneway' },
  { label: 'Vijayawada to Bhimavaram Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Bhimavaram', tripType: 'oneway' },
  { label: 'Vijayawada to Eluru Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Eluru', tripType: 'oneway' },
  { label: 'Vijayawada to Tadepalligudem Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Tadepalligudem', tripType: 'oneway' },
  { label: 'Vijayawada to Tanuku Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Tanuku', tripType: 'oneway' },
  { label: 'Vijayawada to Srisailam Cabs', to: '/outstation-cabs', pickup: 'Vijayawada', destination: 'Srisailam', tripType: 'roundtrip' },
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
