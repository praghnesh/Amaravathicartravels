import React, { createContext, useContext, useState } from 'react';
import { BookingDraft } from '../utils/bookingTransfer';

interface BookingModalContextValue {
  isOpen: boolean;
  prefill: BookingDraft;
  openBooking: (prefill?: BookingDraft) => void;
  closeBooking: () => void;
}

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export const BookingModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingDraft>({});

  const openBooking = (next: BookingDraft = {}) => {
    setPrefill(next);
    setIsOpen(true);
  };

  const closeBooking = () => setIsOpen(false);

  return (
    <BookingModalContext.Provider value={{ isOpen, prefill, openBooking, closeBooking }}>
      {children}
    </BookingModalContext.Provider>
  );
};

export function useBookingModal(): BookingModalContextValue {
  const ctx = useContext(BookingModalContext);
  if (!ctx) throw new Error('useBookingModal must be inside BookingModalProvider');
  return ctx;
}
