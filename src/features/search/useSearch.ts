import { create } from "zustand";
import { SearchParams } from "@/features/search/search.schema";

// Global store so SearchForm and useFlights share the same state
type SearchState = {
  params: SearchParams | null;
  setParams: (p: SearchParams) => void;
};

export const useSearchStore = create<SearchState>((set) => ({
  params: null,
  setParams: (p) => set({ params: p }),
}));
