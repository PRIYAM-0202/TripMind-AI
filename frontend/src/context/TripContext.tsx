import { createContext, useContext, useState, ReactNode } from "react";
import type { Trip } from "@/types/trip";

interface TripContextType {
  trips: Trip[];
  addTrip: (trip: Trip) => void;
}

const TripContext = createContext<TripContextType | undefined>(undefined);

export const TripProvider = ({ children }: { children: ReactNode }) => {
  const [trips, setTrips] = useState<Trip[]>([]);

  const addTrip = (trip: Trip) => {
    setTrips((prev) => [trip, ...prev]);
  };

  return (
    <TripContext.Provider value={{ trips, addTrip }}>
      {children}
    </TripContext.Provider>
  );
};

export const useTrips = () => {
  const context = useContext(TripContext);

  if (!context) {
    throw new Error("useTrips must be used inside TripProvider");
  }

  return context;
};