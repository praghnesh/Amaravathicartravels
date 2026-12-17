import React, { useMemo, useState } from 'react';
import { Phone, Calculator, IndianRupee, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { FLEET } from '../data/fleet';
import { POPULAR_ROUTE_SPECS } from '../data/popularRoutesData';
import { BRAND, buildWhatsAppUrl, formatINR } from '../config/brand';

interface RouteFareCalculatorProps {
  initialRouteSlug?: string;
}

type CalcTripType = 'oneway' | 'roundtrip' | 'local';
type LocalPackageKey = '4h' | '6h' | '8h' | '10h' | '12h';

const LOCAL_SLABS: Record<LocalPackageKey, { label: string; km: number; hrs: number }> = {
  '4h': { label: '4 Hrs / 40 Km', km: 40, hrs: 4 },
  '6h': { label: '6 Hrs / 60 Km', km: 60, hrs: 6 },
  '8h': { label: '8 Hrs / 80 Km', km: 80, hrs: 8 },
  '10h': { label: '10 Hrs / 100 Km', km: 100, hrs: 10 },
  '12h': { label: '12 Hrs / 120 Km', km: 120, hrs: 12 },
};

export const RouteFareCalculator: React.FC<RouteFareCalculatorProps> = ({ initialRouteSlug }) => {
  const initialRoute =
    POPULAR_ROUTE_SPECS.find((r) => r.slug === initialRouteSlug) || POPULAR_ROUTE_SPECS[0];

  const [selectedSlug, setSelectedSlug] = useState(initialRoute.slug);
  const [tripType, setTripType] = useState<CalcTripType>(initialRoute.defaultTripType);
  const [vehicleId, setVehicleId] = useState(FLEET[0].id);
  const [distanceKm, setDistanceKm] = useState(initialRoute.distanceKm);
  const [days, setDays] = useState(1);
  const [localPackage, setLocalPackage] = useState<LocalPackageKey>('8h');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [mobile, setMobile] = useState('');

  const activeRoute = useMemo(
    () => POPULAR_ROUTE_SPECS.find((r) => r.slug === selectedSlug) || POPULAR_ROUTE_SPECS[0],
    [selectedSlug]
  );

  const selectedCar = useMemo(
    () => FLEET.find((v) => v.id === vehicleId) || FLEET[0],
    [vehicleId]
  );

  const handleRouteChange = (nextSlug: string) => {
    setSelectedSlug(nextSlug);
    const next = POPULAR_ROUTE_SPECS.find((r) => r.slug === nextSlug);
    if (next) {
      setTripType(next.defaultTripType);
      setDistanceKm(next.distanceKm);
      setDays(next.defaultTripType === 'roundtrip' && next.distanceKm > 320 ? 2 : 1);
    }
  };

  const calculation = useMemo(() => {
    if (tripType === 'local') {
      const priceMap = {
        '4h': selectedCar.hourly4hr40km,
        '6h': selectedCar.hourly6hr60km,
        '8h': selectedCar.hourly8hr80km,
        '10h': selectedCar.hourly10hr100km,
        '12h': selectedCar.hourly12hr120km,
      };
      const baseFare = priceMap[localPackage];
      const slab = LOCAL_SLABS[localPackage];
      return {
        heading: `Local Package (${slab.label})`,
        total: baseFare,
        formula: `${selectedCar.shortName} • ${slab.label} city package`,
        note: `Extra km ₹${selectedCar.extraKmRate}/km • Extra hr ${formatINR(selectedCar.extraHrRate)}/hr`,
        isFixed: true,
      };
    }

    if (tripType === 'oneway' && activeRoute.fixedRates) {
      let fixedPrice: number | null = null;
      if (selectedCar.id === 'swift-dzire' || selectedCar.id === 'toyota-etios') {
        fixedPrice = activeRoute.fixedRates.sedan;
      } else if (selectedCar.id === 'maruti-ertiga') {
        fixedPrice = activeRoute.fixedRates.suv;
      } else if (selectedCar.id === 'toyota-innova') {
        fixedPrice = activeRoute.fixedRates.innova;
      } else if (selectedCar.id === 'innova-crysta') {
        fixedPrice = activeRoute.fixedRates.crysta;
      }

      if (fixedPrice !== null) {
        return {
          heading: 'Fixed Corridor One-Way Rate',
          total: fixedPrice,
          formula: `${activeRoute.title} (${distanceKm} km) • Fixed flat fare`,
          note: activeRoute.promoNote || 'FASTag tolls & state border tax at actuals.',
          isFixed: true,
        };
      }
    }

    if (activeRoute.slug === 'airport-transfer-cabs' && distanceKm <= 40) {
      const dropFare =
        selectedCar.airportDropFare > 0 ? selectedCar.airportDropFare : selectedCar.hourly4hr40km;
      return {
        heading: 'Gannavaram Airport (VGA) Point Drop',
        total: dropFare,
        formula: `${selectedCar.shortName} direct Vijayawada ⇄ VGA transfer`,
        note: 'Airport parking fees extra at actuals.',
        isFixed: true,
      };
    }

    const totalDistance =
      tripType === 'roundtrip' ? Math.max(distanceKm * 2, days * selectedCar.minKmPerDay) : Math.max(distanceKm, selectedCar.minKmPerDay);

    if (tripType === 'oneway' && selectedCar.oneWayAvailable) {
      const oneWayAmount = Math.max(distanceKm, selectedCar.minKmPerDay) * selectedCar.oneWayRatePerKm;
      return {
        heading: 'Estimated One-Way Outstation Fare',
        total: oneWayAmount,
        formula: `${Math.max(distanceKm, selectedCar.minKmPerDay)} km × ₹${selectedCar.oneWayRatePerKm}/km (One-Way Tariff)`,
        note: 'Zero return fare charged; tolls & parking at actuals.',
        isFixed: false,
      };
    }

    const kmCost = totalDistance * selectedCar.outstationRatePerKm;
    const battaCost = days * selectedCar.driverBatta;
    return {
      heading: tripType === 'roundtrip' ? 'Estimated Round-Trip Fare' : 'Estimated Outstation Fare (Round-Trip Slab)',
      total: kmCost + battaCost,
      formula: `(${totalDistance} billable km × ₹${selectedCar.outstationRatePerKm}/km) + (${days} day × ${formatINR(selectedCar.driverBatta)} batta)`,
      note: `Min ${selectedCar.minKmPerDay} km/day applies for ${selectedCar.shortName}. Tolls, state permit & parking at actuals.`,
      isFixed: false,
    };
  }, [activeRoute, distanceKm, days, localPackage, selectedCar, tripType]);

  const handleConfirmWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `*Fare Calculation Request — ${BRAND.name}*`,
      `• Mobile Number: ${mobile || 'Callback Requested'}`,
      `• Route / Package: ${activeRoute.title}`,
      `• Trip Mode: ${tripType.toUpperCase()}`,
      `• Vehicle: ${selectedCar.name} (${selectedCar.seating}) — ₹${selectedCar.outstationRatePerKm}/km`,
      `• Date: ${date}`,
      `• Estimated Fare Shown: ${formatINR(calculation.total)}`,
      `• Breakdown: ${calculation.formula}`,
    ].join('\n');

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white rounded-sm border border-slate-200 shadow-sm overflow-hidden">
      {/* Step Header Bar */}
      <div className="bg-[#001B8E] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xs bg-white text-[#001B8E] flex items-center justify-center">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <div className="font-display font-extrabold text-sm sm:text-base">
              Interactive Route &amp; Rate Calculator
            </div>
            <div className="text-[11px] text-white/80">
              Select route, trip type, hours &amp; car to see live calculated pricing
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="w-6 h-6 rounded-full bg-white text-[#001B8E] inline-flex items-center justify-center">1</span>
          <span className="text-white/90 hidden sm:inline">Trip Details</span>
          <span className="text-white/50">→</span>
          <span className="w-6 h-6 rounded-full bg-white/20 text-white inline-flex items-center justify-center">2</span>
          <span className="text-white/90 hidden sm:inline">Instant Estimate</span>
          <span className="text-white/50">→</span>
          <span className="w-6 h-6 rounded-full bg-[#22A84A] text-white inline-flex items-center justify-center">3</span>
          <span className="text-white/90 hidden sm:inline">WhatsApp Confirm</span>
        </div>
      </div>

      <form onSubmit={handleConfirmWhatsApp} className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Inputs (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              1. Select Popular Route or Service
            </label>
            <select
              value={selectedSlug}
              onChange={(e) => handleRouteChange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:border-[#001B8E] focus:bg-white focus:outline-none px-4 py-3 text-sm font-bold text-neutral-950"
            >
              {POPULAR_ROUTE_SPECS.map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.slug === 'hourly-local-packages'
                    ? 'Hourly Local Cabs (4 / 6 / 8 / 10 / 12 hrs) — 40 to 120 km'
                    : r.slug === 'airport-transfer-cabs'
                      ? 'Airport Transfer Cabs (VGA 25 km / RGIA 290 km)'
                      : `${r.title} — ${r.distanceKm} km`}
                </option>
              ))}
            </select>
          </div>

          {/* Trip Mode Switch */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              2. Select Trip Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'oneway' as const, label: 'One Way' },
                { id: 'roundtrip' as const, label: 'Round Trip' },
                { id: 'local' as const, label: 'Local Hours' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setTripType(m.id)}
                  className={`py-2.5 rounded-xl text-xs font-extrabold cursor-pointer transition-all border ${
                    tripType === m.id
                      ? 'bg-[#001B8E] text-white border-[#001B8E] shadow-xs'
                      : 'bg-slate-50 text-neutral-900 border-slate-200 hover:border-[#001B8E]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                3. Choose Car / Coach
              </label>
              <select
                value={vehicleId}
                onChange={(e) => setVehicleId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:border-[#001B8E] focus:bg-white focus:outline-none px-3.5 py-3 text-xs sm:text-sm font-bold text-neutral-950"
              >
                {FLEET.map((car) => (
                  <option key={car.id} value={car.id}>
                    {car.name} — ₹{car.outstationRatePerKm}/km
                  </option>
                ))}
              </select>
            </div>

            {tripType === 'local' ? (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  4. Select Hourly Package
                </label>
                <select
                  value={localPackage}
                  onChange={(e) => setLocalPackage(e.target.value as LocalPackageKey)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:border-[#001B8E] focus:bg-white focus:outline-none px-3.5 py-3 text-xs sm:text-sm font-bold text-neutral-950"
                >
                  {Object.entries(LOCAL_SLABS).map(([k, val]) => (
                    <option key={k} value={k}>
                      {val.label} Rental
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    One-Way Km
                  </label>
                  <input
                    type="number"
                    min={20}
                    max={3000}
                    value={distanceKm}
                    onChange={(e) => setDistanceKm(Math.max(20, Number(e.target.value) || 20))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:border-[#001B8E] focus:bg-white focus:outline-none px-3 py-3 text-sm font-bold text-neutral-950"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Trip Days
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={15}
                    value={days}
                    onChange={(e) => setDays(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:border-[#001B8E] focus:bg-white focus:outline-none px-3 py-3 text-sm font-bold text-neutral-950"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="10-digit Mobile Number"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:border-[#001B8E] focus:bg-white focus:outline-none px-3.5 py-3 text-sm font-bold text-neutral-950"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Pickup Date
              </label>
              <input
                type="date"
                value={date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:border-[#001B8E] focus:bg-white focus:outline-none px-3.5 py-3 text-sm font-bold text-neutral-950"
              />
            </div>
          </div>
        </div>

        {/* Right Live Calculated Fare Box (5 cols) */}
        <div className="lg:col-span-5 bg-[#F1F5F9] rounded-2xl p-6 border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#001B8E]">
              {calculation.heading}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
              <CheckCircle2 className="w-3 h-3" /> Transparent Rate
            </span>
          </div>

          <div className="bg-white rounded-sm p-5 border border-slate-200 space-y-2">
            <div className="text-xs font-bold text-slate-400 uppercase">Estimated Total Fare</div>
            <div className="flex items-baseline gap-1 font-display text-3xl sm:text-4xl font-extrabold text-neutral-950">
              <IndianRupee className="w-6 h-6 text-[#001B8E]" />
              <span>{formatINR(calculation.total).replace('₹', '')}</span>
            </div>
            <div className="text-xs font-bold text-neutral-900">{calculation.formula}</div>
            <p className="text-[11px] text-slate-500 leading-relaxed">{calculation.note}</p>
          </div>

          <div className="space-y-2.5">
            <button
              type="submit"
              className="w-full py-3 rounded-xs bg-[#22A84A] hover:bg-[#1c923f] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Book This Fare on WhatsApp</span>
            </button>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="w-full py-3 rounded-xs bg-[#001B8E] hover:bg-[#001366] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-xs transition-colors"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Call {BRAND.phoneDigitsZero}</span>
            </a>
          </div>
        </div>
      </form>
    </div>
  );
};
