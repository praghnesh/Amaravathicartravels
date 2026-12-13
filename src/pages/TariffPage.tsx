import React from 'react';
import { IndianRupee, CheckCircle2, Info, Phone } from 'lucide-react';
import { FLEET } from '../data/fleet';
import { POPULAR_ROUTES } from '../data/routes';
import { BRAND, formatINR } from '../config/brand';
import { PageBanner } from '../components/PageBanner';
import { useBookingModal } from '../context/BookingModalContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const TariffPage: React.FC = () => {
  const { openBooking } = useBookingModal();

  usePageSeo({
    title: 'Transparent Cab & Bus Tariff Chart | Vijayawada to Hyderabad Fixed Rates — Amaravathi Car Travels',
    description:
      'Clear cab tariff chart from ₹13/km. Fixed Hyderabad ⇄ Vijayawada & Guntur rates: Sedan ₹5,000, SUV ₹6,000, Innova ₹8,000, Crysta ₹8,500. Zero hidden AC fees.',
  });

  const fixedRoutes = POPULAR_ROUTES.filter((r) => Boolean(r.fixedRates));

  return (
    <div>
      <PageBanner
        badge="No Surprises Pricing"
        title="Transparent Tariff & Fixed Corridor Fares"
        subtitle="Upfront per-km rates, local hourly slabs (4h / 8h / 12h), and fixed-price highway corridors with zero hidden AC charges."
        icon={<IndianRupee className="w-3.5 h-3.5" />}
      />

      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
              Hyderabad ⇄ Vijayawada &amp; Guntur Fixed Route Packages
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Flat highway corridor fares between Vijayawada, Guntur, Hyderabad City &amp; Shamshabad Airport (RGIA). Promotional one-way sedan drops start from ₹4,999/-.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {fixedRoutes.map((route) => (
              <div
                key={route.id}
                className="bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div>
                    <div className="text-[11px] font-bold text-amber-700 uppercase">
                      {route.distanceKm} km • {route.duration}
                    </div>
                    <h3 className="font-display text-base font-black text-slate-900 mt-0.5">
                      {route.from} to {route.to}
                    </h3>
                  </div>

                  {route.fixedRates && (
                    <div className="space-y-1.5 text-xs bg-white border border-slate-200 rounded-xl p-3">
                      <div className="flex justify-between font-semibold text-slate-700">
                        <span>Sedan (4+1)</span>
                        <strong className="text-slate-950">{formatINR(route.fixedRates.sedan)}</strong>
                      </div>
                      <div className="flex justify-between font-semibold text-slate-700">
                        <span>SUV Ertiga (6+1)</span>
                        <strong className="text-slate-950">{formatINR(route.fixedRates.suv)}</strong>
                      </div>
                      <div className="flex justify-between font-semibold text-slate-700">
                        <span>Innova (7+1)</span>
                        <strong className="text-slate-950">{formatINR(route.fixedRates.innova)}</strong>
                      </div>
                      <div className="flex justify-between font-semibold text-slate-700">
                        <span>Innova Crysta (7+1)</span>
                        <strong className="text-amber-700">{formatINR(route.fixedRates.crysta)}</strong>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => openBooking({ pickup: route.from, destination: route.to })}
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer"
                >
                  Book Fixed Corridor
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
              Outstation &amp; Group Coach Per-Km Rate Card
            </h2>
            <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-xs">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-slate-900 text-amber-300 text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-4 font-extrabold">Vehicle</th>
                    <th className="py-3.5 px-4 font-extrabold">Seating</th>
                    <th className="py-3.5 px-4 font-extrabold">Round Trip</th>
                    <th className="py-3.5 px-4 font-extrabold">One-Way</th>
                    <th className="py-3.5 px-4 font-extrabold">Min Km / Day</th>
                    <th className="py-3.5 px-4 font-extrabold">Driver Batta</th>
                    <th className="py-3.5 px-4 font-extrabold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {FLEET.map((car) => (
                    <tr key={car.id} className="hover:bg-amber-50/40">
                      <td className="py-3.5 px-4 font-black text-slate-900">{car.name}</td>
                      <td className="py-3.5 px-4 text-slate-600 font-semibold">{car.seating}</td>
                      <td className="py-3.5 px-4 font-black text-slate-900">₹{car.outstationRatePerKm}/km</td>
                      <td className="py-3.5 px-4 font-semibold text-slate-700">
                        {car.oneWayAvailable ? `₹${car.oneWayRatePerKm}/km` : 'Round Trip'}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{car.minKmPerDay} km</td>
                      <td className="py-3.5 px-4 text-slate-700 font-semibold">{formatINR(car.driverBatta)}/day</td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => openBooking({ vehicleId: car.id })}
                          className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer"
                        >
                          Book
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
              Local City Hourly Packages (4h / 8h / 12h)
            </h2>
            <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-xs">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-slate-900 text-amber-300 text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-4 font-extrabold">Vehicle</th>
                    <th className="py-3.5 px-4 font-extrabold">4 Hrs / 40 Km</th>
                    <th className="py-3.5 px-4 font-extrabold">8 Hrs / 80 Km</th>
                    <th className="py-3.5 px-4 font-extrabold">12 Hrs / 120 Km</th>
                    <th className="py-3.5 px-4 font-extrabold">Extra Km</th>
                    <th className="py-3.5 px-4 font-extrabold">Extra Hr</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {FLEET.map((car) => (
                    <tr key={car.id} className="hover:bg-amber-50/40">
                      <td className="py-3.5 px-4 font-black text-slate-900">{car.shortName}</td>
                      <td className="py-3.5 px-4 font-black text-slate-900">{formatINR(car.hourly4hr40km)}</td>
                      <td className="py-3.5 px-4 font-black text-slate-900">{formatINR(car.hourly8hr80km)}</td>
                      <td className="py-3.5 px-4 font-black text-slate-900">{formatINR(car.hourly12hr120km)}</td>
                      <td className="py-3.5 px-4 text-slate-700 font-semibold">₹{car.extraKmRate}/km</td>
                      <td className="py-3.5 px-4 text-slate-700 font-semibold">{formatINR(car.extraHrRate)}/hr</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-extrabold uppercase">
                <Info className="w-4 h-4" />
                <span>Billing Clarity Guarantee</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-black">What Is Included &amp; What Is At Actuals</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 pt-1">
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>AC stays ON throughout without extra cost</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Fuel &amp; vehicle maintenance included</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>FASTag tolls, parking &amp; state tax as per receipt</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Garage-to-garage or point-to-point clarified upfront</span>
                </li>
              </ul>
            </div>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="shrink-0 px-6 py-3.5 rounded-2xl bg-[#008a00] hover:bg-[#007500] text-white font-black text-sm inline-flex items-center gap-2 shadow-lg"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Call for Quote: {BRAND.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
