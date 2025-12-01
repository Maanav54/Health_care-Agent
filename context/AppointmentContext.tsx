import React, { createContext, ReactNode, useContext, useState } from 'react';

export interface Appointment {
  name: string;
  age: string;
  gender: string;
  department: string;
  date: string;
  time: string;
  symptoms: string;
  status: 'pending' | 'confirmed';
}

interface AppointmentContextType {
  appointment: Appointment | null;
  setAppointment: (appt: Appointment | null) => void;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

export function AppointmentProvider({ children }: { children: ReactNode }) {
  const [appointment, setAppointment] = useState<Appointment | null>(null);

  return (
    <AppointmentContext.Provider value={{ appointment, setAppointment }}>
      {children}
    </AppointmentContext.Provider>
  );
}

export function useAppointment() {
  const context = useContext(AppointmentContext);
  if (context === undefined) {
    throw new Error('useAppointment must be used within an AppointmentProvider');
  }
  return context;
}
