import React, { useState } from 'react';
import { ArrowRight, Calendar, Clock, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { FLEET } from '../data/fleet';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { LocationInput } from './LocationInput';

type ModeKey = 'outstation' | 'local' | 'airport';

export const BookingWidget: React.FC = () => {
  const [mode, setMode] = useState<ModeKey>('outstation');
  const [tripType, setTripType] = useState<'oneway' | 'roundtrip'>('oneway');
  const [pickup, setPickup] = useState('Vijayawada');
  const [destination, setDestination] = useState('Hyderabad');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('06:00 AM');
  const [vehicleId, setVehicleId] = useState(FLEET[0].id);
  const [phone, setPhone] = useState('');

  const availableVehicles =
    mode === 'airport'
      ? FLEET.filter((v) => v.airportAvailable)
      : mode === 'outstation' && tripType === 'oneway'
      ? FLEET.filter((v) => v.oneWayAvailable)
      : FLEET;

  const selectedCar = availableVehicles.find((v) => v.id === vehicleId) || availableVehicles[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `*Cab Booking Request — ${BRAND.name}*`,
      `• Service: ${
        mode === 'airport'
          ? 'Airport Taxi (VGA / RGIA)'
          : mode === 'local'
          ? 'Local Hourly Package'
          : `Outstation (${tripType === 'oneway' ? 'One-Way Drop' : 'Round Trip'})`
      }`,
      `• Mobile: ${phone || 'Requested callback'}`,
      `• Pickup: ${pickup}`,
      `• Drop / Package: ${mode === 'local' ? '4 Hr / 8 Hr City Rental' : destination}`,
      `• Vehicle: ${selectedCar.name} (${selectedCar.seating})`,
      `• Date & Time: ${date} at ${time}`,
    ];
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white text-slate-900 rounded-3xl p-5 sm:p-6 shadow-2xl border border-slate-200 space-y-4"
    >
      <div>
        <div className="font-display text-xl font-black text-slate-900">Book Your Ride</div>
        <p className="text-xs text-slate-500 mt-0.5">
          Instant WhatsApp &amp; phone dispatch • Zero advance deposit
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold">
        {[
          { id: 'outstation' as ModeKey, label: 'Outstation' },
          { id: 'local' as ModeKey, label: 'Local Rental' },
          { id: 'airport' as ModeKey, label: 'Airport Taxi' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`py-2 rounded-lg transition-all cursor-pointer ${
              mode === tab.id ? 'bg-slate-900 text-amber-400 shadow-sm' : 'text-slate-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {mode === 'outstation' && (
        <div className="grid grid-cols-2 gap-2 text-xs font-bold">
          {(['oneway', 'roundtrip'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTripType(t)}
              className={`py-2 rounded-xl border transition-all cursor-pointer ${
                tripType === t
                  ? 'border-amber-500 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              {t === 'oneway' ? 'One-Way Drop' : 'Round Trip'}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">Pickup Point</label>
          <LocationInput
            value={pickup}
            onChange={setPickup}
            placeholder="Vijayawada, Benz Circle, Guntur..."
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:border-amber-500"
          />
        </div>
        {mode !== 'local' && (
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              {mode === 'airport' ? 'Airport' : 'Destination'}
            </label>
            <LocationInput
              value={destination}
              onChange={setDestination}
              placeholder="Hyderabad, Tirupati, Vizag..."
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:border-amber-500"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
            <Calendar className="w-3 h-3 text-amber-600" /> Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-600" /> Pickup Time
          </label>
          <input
            type="text"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">Select Vehicle</label>
          <select
            value={selectedCar.id}
            onChange={(e) => setVehicleId(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold bg-white"
          >
            {availableVehicles.map((c) => (
              <option key={c.id} value={c.id}>
                {c.shortName} — ₹{mode === 'outstation' && tripType === 'oneway' ? c.oneWayRatePerKm : c.outstationRatePerKm}/km
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">Mobile Number</label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all"
      >
        <MessageCircle className="w-4 h-4" />
        <span>Get Instant Fare on WhatsApp</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
          <ShieldCheck className="w-3.5 h-3.5" /> GPS-Tracked &amp; Safe
        </span>
        <a href={`tel:${BRAND.phoneRaw}`} className="font-bold text-slate-900 hover:text-amber-700 inline-flex items-center gap-1">
          <Phone className="w-3 h-3 text-emerald-700" /> Call {BRAND.phoneDisplay}
        </a>
      </div>
    </form>
  );
};
