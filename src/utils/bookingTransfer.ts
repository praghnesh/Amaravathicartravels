export interface BookingDraft {
  mode?: 'outstation' | 'airport' | 'local';
  tripType?: 'oneway' | 'roundtrip';
  pickup?: string;
  destination?: string;
  date?: string;
  time?: string;
  vehicleId?: string;
  phone?: string;
  notes?: string;
}

const KEY = 'amaravathi_booking_draft_v2';

export function saveBookingDraft(draft: BookingDraft): void {
  try {
    const prev = loadBookingDraft() || {};
    sessionStorage.setItem(KEY, JSON.stringify({ ...prev, ...draft }));
  } catch {
    // ignore storage errors
  }
}

export function loadBookingDraft(): BookingDraft | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as BookingDraft) : null;
  } catch {
    return null;
  }
}
