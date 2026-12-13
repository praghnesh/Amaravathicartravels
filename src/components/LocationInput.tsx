import React, { useEffect, useRef, useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { HUB_LOCATIONS } from '../data/routes';

interface LocationInputProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}

interface PinEntry {
  p: string;
  o: string;
  d: string;
  s: string;
}

let cachedPins: PinEntry[] | null = null;

async function getPins(): Promise<PinEntry[]> {
  if (cachedPins) return cachedPins;
  try {
    const base = import.meta.env.BASE_URL.endsWith('/')
      ? import.meta.env.BASE_URL
      : `${import.meta.env.BASE_URL}/`;
    const res = await fetch(`${base}data/india-pincodes.json`);
    if (!res.ok) return [];
    const raw = (await res.json()) as PinEntry[];
    cachedPins = raw;
    return raw;
  } catch {
    return [];
  }
}

export const LocationInput: React.FC<LocationInputProps> = ({
  value,
  onChange,
  placeholder = 'City, area, or 6-digit PIN',
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const [matches, setMatches] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = value.trim().toLowerCase();
    if (!q) {
      setMatches(HUB_LOCATIONS.slice(0, 8));
      return;
    }

    const hubHits = HUB_LOCATIONS.filter((h) => h.toLowerCase().includes(q));
    if (/^\d{2,6}$/.test(q)) {
      getPins().then((pins) => {
        const pinHits = pins
          .filter((entry) => entry.p.startsWith(q))
          .slice(0, 8)
          .map((e) => `${e.o}, ${e.d} (${e.p})`);
        setMatches(pinHits.length > 0 ? pinHits : hubHits.slice(0, 8));
      });
    } else {
      setMatches(hubHits.slice(0, 8));
    }
  }, [value]);

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <input
          type="text"
          value={value}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
          }}
          placeholder={placeholder}
          autoComplete="off"
          className={`${className} pr-8`}
        />
        {value.length > 0 && (
          <button
            type="button"
            tabIndex={-1}
            aria-label="Clear location"
            onMouseDown={(e) => {
              e.preventDefault();
              onChange('');
              setOpen(true);
            }}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {open && matches.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white rounded-xl border border-slate-200 shadow-2xl max-h-56 overflow-y-auto divide-y divide-slate-100">
          {matches.map((item) => (
            <button
              key={item}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                onChange(item);
                setOpen(false);
              }}
              className="w-full text-left px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-amber-50 flex items-center gap-2 cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="truncate">{item}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
