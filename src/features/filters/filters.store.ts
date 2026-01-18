import { create } from "zustand";

type Filters = {
  maxPrice: number;
  stops: number[];
  airlines: string[];
  maxDurationMin: number;
};

export const useFiltersStore = create<Filters>(() => ({
  maxPrice: 1200,
  stops: [],
  airlines: [],
  maxDurationMin: 24 * 60,
}));
