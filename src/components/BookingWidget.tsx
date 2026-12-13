import React, { useMemo, useState } from 'react';
import { Calendar, ChevronDown, IndianRupee } from 'lucide-react';
import { FLEET, Vehicle } from '../data/fleet';
import { formatINR } from '../config/brand';
import { useBookingModal } from '../context/BookingModalContext';

interface RouteOption {
  id: string;
  label: string;
  pickup: string;
  destination: string;
  mode: 'outstation' | 'airport' | 'local';
  tripType: 'oneway' | 'roundtrip';
  packageTag?: '4h' | '6h' | '8h' | '10h' | '12h';
  distanceKm?: number;
  fixedRates?: {
    sedan: number;
    suv: number;
    innova: number;
    crysta: number;
  };
}

const ROUTE_OPTIONS: RouteOption[] = [
  {
    id: 'vja-hyd-oneway',
    label: 'Vijayawada to Hyderabad Cabs - One Way (275 km)',
    pickup: 'Vijayawada',
    destination: 'Hyderabad',
    mode: 'outstation',
    tripType: 'oneway',
    distanceKm: 275,
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
  },
  {
    id: 'vja-hyd-round',
    label: 'Vijayawada to Hyderabad Cabs - Round Trip (550 km)',
    pickup: 'Vijayawada',
    destination: 'Hyderabad',
    mode: 'outstation',
    tripType: 'roundtrip',
    distanceKm: 550,
  },
  {
    id: 'gnt-hyd-oneway',
    label: 'Guntur to Hyderabad Cabs - One Way (295 km)',
    pickup: 'Guntur',
    destination: 'Hyderabad',
    mode: 'outstation',
    tripType: 'oneway',
    distanceKm: 295,
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
  },
  {
    id: 'gnt-hyd-round',
    label: 'Guntur to Hyderabad Cabs - Round Trip (590 km)',
    pickup: 'Guntur',
    destination: 'Hyderabad',
    mode: 'outstation',
    tripType: 'roundtrip',
    distanceKm: 590,
  },
  {
    id: 'hyd-gnt-oneway',
    label: 'Hyderabad to Guntur Cabs - One Way (295 km)',
    pickup: 'Hyderabad',
    destination: 'Guntur',
    mode: 'outstation',
    tripType: 'oneway',
    distanceKm: 295,
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
  },
  {
    id: 'hyd-gnt-round',
    label: 'Hyderabad to Guntur Cabs - Round Trip (590 km)',
    pickup: 'Hyderabad',
    destination: 'Guntur',
    mode: 'outstation',
    tripType: 'roundtrip',
    distanceKm: 590,
  },
  {
    id: 'hyd-vja-oneway',
    label: 'Hyderabad to Vijayawada Cabs - One Way (275 km)',
    pickup: 'Hyderabad',
    destination: 'Vijayawada',
    mode: 'outstation',
    tripType: 'oneway',
    distanceKm: 275,
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
  },
  {
    id: 'hyd-vja-round',
    label: 'Hyderabad to Vijayawada Cabs - Round Trip (550 km)',
    pickup: 'Hyderabad',
    destination: 'Vijayawada',
    mode: 'outstation',
    tripType: 'roundtrip',
    distanceKm: 550,
  },
  {
    id: 'local-4h',
    label: '4 Hours (40 Km) Local Cabs Rental',
    pickup: 'Vijayawada / Guntur City',
    destination: '4 Hours / 40 Km Local Package',
    mode: 'local',
    tripType: 'roundtrip',
    packageTag: '4h',
  },
  {
    id: 'local-6h',
    label: '6 Hours (60 Km) Local Cabs Rental',
    pickup: 'Vijayawada / Guntur City',
    destination: '6 Hours / 60 Km Local Package',
    mode: 'local',
    tripType: 'roundtrip',
    packageTag: '6h',
  },
  {
    id: 'local-8h',
    label: '8 Hours (80 Km) Local Cabs Rental',
    pickup: 'Vijayawada / Guntur City',
    destination: '8 Hours / 80 Km Local Package',
    mode: 'local',
    tripType: 'roundtrip',
    packageTag: '8h',
  },
  {
    id: 'local-10h',
    label: '10 Hours (100 Km) Local Cabs Rental',
    pickup: 'Vijayawada / Guntur City',
    destination: '10 Hours / 100 Km Local Package',
    mode: 'local',
    tripType: 'roundtrip',
    packageTag: '10h',
  },
  {
    id: 'local-12h',
    label: '12 Hours (120 Km) Local Cabs Rental',
    pickup: 'Vijayawada / Guntur City',
    destination: '12 Hours / 120 Km Local Package',
    mode: 'local',
    tripType: 'roundtrip',
    packageTag: '12h',
  },
  {
    id: 'airport-vga',
    label: 'Airport Transfer Cabs (Gannavaram 25 km) - Local',
    pickup: 'Vijayawada City',
    destination: 'Gannavaram Airport (VGA)',
    mode: 'airport',
    tripType: 'oneway',
  },
  {
    id: 'airport-rgia',
    label: 'Hyderabad Airport (Shamshabad 290 km) Cabs',
    pickup: 'Vijayawada / Guntur',
    destination: 'Shamshabad Airport (RGIA)',
    mode: 'airport',
    tripType: 'oneway',
    fixedRates: { sedan: 5000, suv: 6000, innova: 8000, crysta: 8500 },
  },
  {
    id: 'vja-tpt-oneway',
    label: 'Vijayawada to Tirupati Cabs - One Way (410 km)',
    pickup: 'Vijayawada',
    destination: 'Tirupati',
    mode: 'outstation',
    tripType: 'oneway',
    distanceKm: 410,
  },
  {
    id: 'vja-tpt-round',
    label: 'Vijayawada to Tirupati Cabs - Round Trip (820 km)',
    pickup: 'Vijayawada',
    destination: 'Tirupati',
    mode: 'outstation',
    tripType: 'roundtrip',
    distanceKm: 820,
  },
  {
    id: 'vja-vzg-oneway',
    label: 'Vijayawada to Vizag Cabs - One Way (350 km)',
    pickup: 'Vijayawada',
    destination: 'Visakhapatnam (Vizag)',
    mode: 'outstation',
    tripType: 'oneway',
    distanceKm: 350,
  },
  {
    id: 'vja-vzg-round',
    label: 'Vijayawada to Vizag Cabs - Round Trip (700 km)',
    pickup: 'Vijayawada',
    destination: 'Visakhapatnam (Vizag)',
    mode: 'outstation',
    tripType: 'roundtrip',
    distanceKm: 700,
  },
  {
    id: 'vja-chn-oneway',
    label: 'Vijayawada to Chennai Cabs - One Way (455 km)',
    pickup: 'Vijayawada',
    destination: 'Chennai',
    mode: 'outstation',
    tripType: 'oneway',
    distanceKm: 455,
  },
  {
    id: 'vja-chn-round',
    label: 'Vijayawada to Chennai Cabs - Round Trip (910 km)',
    pickup: 'Vijayawada',
    destination: 'Chennai',
    mode: 'outstation',
    tripType: 'roundtrip',
    distanceKm: 910,
  },
  {
    id: 'vja-rjy-oneway',
    label: 'Vijayawada - Rajahmundry Cabs - One Way (165 km)',
    pickup: 'Vijayawada',
    destination: 'Rajahmundry',
    mode: 'outstation',
    tripType: 'oneway',
    distanceKm: 165,
  },
  {
    id: 'vja-rjy-round',
    label: 'Vijayawada - Rajahmundry Cabs - Round Trip (330 km)',
    pickup: 'Vijayawada',
    destination: 'Rajahmundry',
    mode: 'outstation',
    tripType: 'roundtrip',
    distanceKm: 330,
  },
  {
    id: 'vja-bvm-oneway',
    label: 'Vijayawada - Bhimavaram Cabs - One Way (115 km)',
    pickup: 'Vijayawada',
    destination: 'Bhimavaram',
    mode: 'outstation',
    tripType: 'oneway',
    distanceKm: 115,
  },
  {
    id: 'vja-bvm-round',
    label: 'Vijayawada - Bhimavaram Cabs - Round Trip (230 km)',
    pickup: 'Vijayawada',
    destination: 'Bhimavaram',
    mode: 'outstation',
    tripType: 'roundtrip',
    distanceKm: 230,
  },
];

function computeEstimate(route: RouteOption, car: Vehicle): string {
  if (route.packageTag) {
    const map = {
      '4h': car.hourly4hr40km,
      '6h': car.hourly6hr60km,
      '8h': car.hourly8hr80km,
      '10h': car.hourly10hr100km,
      '12h': car.hourly12hr120km,
    };
    return `${formatINR(map[route.packageTag])} (${route.packageTag.toUpperCase()} Pack)`;
  }

  if (route.id === 'airport-vga') {
    const base = car.airportDropFare > 0 ? car.airportDropFare : car.hourly4hr40km;
    return `From ${formatINR(base)}`;
  }

  if (route.fixedRates) {
    if (car.id === 'swift-dzire' || car.id === 'toyota-etios') {
      return `Fixed ${formatINR(route.fixedRates.sedan)} (Offers from ₹4,999/-)`;
    }
    if (car.id === 'maruti-ertiga') return `Fixed ${formatINR(route.fixedRates.suv)}`;
    if (car.id === 'toyota-innova') return `Fixed ${formatINR(route.fixedRates.innova)}`;
    if (car.id === 'innova-crysta') return `Fixed ${formatINR(route.fixedRates.crysta)}`;
  }

  const dist = route.distanceKm || 250;
  if (route.tripType === 'oneway' && car.oneWayAvailable) {
    return `Est. ${formatINR(dist * car.oneWayRatePerKm)}`;
  }
  const billableKm = Math.max(dist, car.minKmPerDay);
  return `From ${formatINR(billableKm * car.outstationRatePerKm)} (+Batta)`;
}

export const BookingWidget: React.FC = () => {
  const { openBooking } = useBookingModal();
  const [routeId, setRouteId] = useState(ROUTE_OPTIONS[0].id);
  const [date, setDate] = useState('');
  const [vehicleId, setVehicleId] = useState(FLEET[0].id);

  const selectedRoute = useMemo(
    () => ROUTE_OPTIONS.find((r) => r.id === routeId) || ROUTE_OPTIONS[0],
    [routeId]
  );

  const selectedCar = useMemo(
    () => FLEET.find((v) => v.id === vehicleId) || FLEET[0],
    [vehicleId]
  );

  const estimateLabel = useMemo(
    () => computeEstimate(selectedRoute, selectedCar),
    [selectedRoute, selectedCar]
  );

  const handleBookNow = (e: React.FormEvent) => {
    e.preventDefault();
    openBooking({
      mode: selectedRoute.mode,
      tripType: selectedRoute.tripType,
      pickup: selectedRoute.pickup,
      destination: selectedRoute.destination,
      date: date || undefined,
      vehicleId: selectedCar.id,
      notes: `${selectedRoute.label} • ${estimateLabel}`,
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 className="font-display text-sm sm:text-base font-extrabold text-[#0E223D]">
          Get a fare for your trip
        </h2>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200/70 text-[#F06418] text-xs font-extrabold">
          <IndianRupee className="w-3.5 h-3.5" />
          <span>{estimateLabel}</span>
        </div>
      </div>

      <form
        onSubmit={handleBookNow}
        className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end"
      >
        {/* ROUTE */}
        <div className="md:col-span-4">
          <label
            htmlFor="fare-route"
            className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
          >
            Route
          </label>
          <div className="relative">
            <select
              id="fare-route"
              value={routeId}
              onChange={(e) => setRouteId(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-white hover:border-orange-300 focus:border-[#F06418] focus:outline-none px-3.5 py-2.5 pr-9 text-xs sm:text-sm font-semibold text-[#0E223D] cursor-pointer"
            >
              {ROUTE_OPTIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* DATE */}
        <div className="md:col-span-3">
          <label
            htmlFor="fare-date"
            className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
          >
            Date
          </label>
          <div className="relative">
            <input
              id="fare-date"
              type="date"
              value={date}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white hover:border-orange-300 focus:border-[#F06418] focus:outline-none px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#0E223D]"
            />
            <Calendar className="w-4 h-4 text-slate-400 pointer-events-none hidden" />
          </div>
        </div>

        {/* CAR TYPE */}
        <div className="md:col-span-3">
          <label
            htmlFor="fare-car"
            className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
          >
            Car Type
          </label>
          <div className="relative">
            <select
              id="fare-car"
              value={vehicleId}
              onChange={(e) => setVehicleId(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-white hover:border-orange-300 focus:border-[#F06418] focus:outline-none px-3.5 py-2.5 pr-9 text-xs sm:text-sm font-semibold text-[#0E223D] cursor-pointer"
            >
              {FLEET.map((car) => (
                <option key={car.id} value={car.id}>
                  {car.name} - {car.seating} - Rs {car.outstationRatePerKm}/km
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* BOOK NOW */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full py-3 px-5 rounded-full bg-[#F06418] hover:bg-[#DC530A] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </form>
    </div>
  );
};
