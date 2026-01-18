import { create } from "zustand";
import { AmadeusFlight } from "@/lib/api";

export type SelectedFlightState = {
  selectedFlight: AmadeusFlight | null;
  selectFlight: (flight: AmadeusFlight) => void;
  clear: () => void;
};

export const useSelectedFlight = create<SelectedFlightState>((set) => ({
  selectedFlight: null,
  selectFlight: (flight) => set({ selectedFlight: flight }),
  clear: () => set({ selectedFlight: null }),
}));
