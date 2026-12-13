import React, { useEffect, useState } from 'react';
import { X, Phone } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { useBookingModal } from '../context/BookingModalContext';
import { FLEET } from '../data/fleet';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { LocationInput } from './LocationInput';

export const QuickBookingModal: React.FC = () => {
  const { isOpen, prefill, closeBooking } = useBookingModal();
  const [phone, setPhone] = useState('');
  const [pickup, setPickup] = useState('Vijayawada');
  const [destination, setDestination] = useState('Hyderabad');
  const [vehicleId, setVehicleId] = useState(FLEET[0].id);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);

  useEffect(() => {
    if (isOpen) {
      if (prefill.pickup) setPickup(prefill.pickup);
      if (prefill.destination) setDestination(prefill.destination);
      if (prefill.vehicleId) setVehicleId(prefill.vehicleId);
      if (prefill.date) setDate(prefill.date);
    }
  }, [isOpen, prefill]);

  if (!isOpen) return null;

  const car = FLEET.find((c) => c.id === vehicleId) || FLEET[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `*Quick Booking — ${BRAND.name}*`,
      `• Mobile: ${phone || 'Callback requested'}`,
      `• Pickup: ${pickup}`,
      `• Destination / Package: ${destination}`,
      `• Vehicle: ${car.name} (${car.seating}) — ₹${car.outstationRatePerKm}/km`,
      `• Date: ${date}`,
      prefill.notes ? `• Selected Fare / Route: ${prefill.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    closeBooking();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F2137]/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={closeBooking}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-xl font-extrabold text-[#0E223D]">Quick Cab Booking</h3>
            <p className="text-xs text-slate-500">Zero advance • Driver assigned in minutes</p>
          </div>
          <button
            type="button"
            onClick={closeBooking}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer text-[#0E223D]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {prefill.notes && (
          <div className="rounded-xl bg-orange-50 border border-orange-200 px-3 py-2 text-xs font-bold text-[#F06418]">
            {prefill.notes}
          </div>
        )}

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Mobile Number</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter 10-digit mobile number"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-[#F06418] focus:outline-none text-sm font-semibold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Pickup Point</label>
            <LocationInput
              value={pickup}
              onChange={setPickup}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-[#F06418] focus:outline-none text-sm font-semibold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Drop / Package</label>
            <LocationInput
              value={destination}
              onChange={setDestination}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-[#F06418] focus:outline-none text-sm font-semibold"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Vehicle</label>
              <select
                value={vehicleId}
                onChange={(e) => setVehicleId(e.target.value)}
                className="w-full px-2.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#F06418] focus:outline-none text-xs font-semibold bg-white"
              >
                {FLEET.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.shortName} (₹{f.outstationRatePerKm}/km)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-2.5 py-2 rounded-xl border border-slate-300 focus:border-[#F06418] focus:outline-none text-xs font-semibold"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-full bg-[#F06418] hover:bg-[#DC530A] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md"
        >
          <WhatsAppIcon className="w-4 h-4" /> Confirm via WhatsApp ({BRAND.phoneDisplay})
        </button>

        <a
          href={`tel:${BRAND.phoneRaw}`}
          className="w-full py-2.5 rounded-full bg-[#008a00] hover:bg-[#007500] text-white font-bold text-xs flex items-center justify-center gap-1.5"
        >
          <Phone className="w-3.5 h-3.5 fill-white" /> Or Call {BRAND.phoneDisplay}
        </a>
      </form>
    </div>
  );
};
