import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, BarberProfile, Booking } from '../types';

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  barbers: BarberProfile[];
  setBarbers: (barbers: BarberProfile[]) => void;
  bookings: Booking[];
  setBookings: (bookings: Booking[]) => void;
  selectedBarber: BarberProfile | null;
  setSelectedBarber: (barber: BarberProfile | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [barbers, setBarbers] = useState<BarberProfile[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedBarber, setSelectedBarber] = useState<BarberProfile | null>(null);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      isDarkMode,
      toggleDarkMode,
      barbers,
      setBarbers,
      bookings,
      setBookings,
      selectedBarber,
      setSelectedBarber
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}