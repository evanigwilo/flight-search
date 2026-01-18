import { useMemo } from "react";
import { useFlights } from "@/features/flights/useFlights";
import { useFiltersStore } from "@/features/filters/filters.store";

export const useFilteredFlights = () => {
  const { data = [] } = useFlights();
  const { maxPrice, stops, airlines, maxDurationMin } = useFiltersStore();

  return useMemo(
    () =>
      data.filter(
        (flight) =>
          flight.price <= maxPrice &&
          (stops.length ? stops.includes(flight.stops) : true) &&
          (airlines.length ? airlines.includes(flight.airline) : true) &&
          flight.durationMin <= maxDurationMin
      ),
    [data, maxPrice, stops, airlines, maxDurationMin]
  );
};
