import { Fragment } from "react/jsx-runtime";
import { Spinner } from "@/components/ui/Spinner";
import { FlightsList } from "@/features/flights/FlightsList";
import { useFlights } from "@/features/flights/useFlights";
import { PriceTrendChart } from "@/features/charts/PriceTrendChart";
import { useFilteredFlights } from "../filters/useFilteredFlights";
export const FlightsSection = () => {
  const { isLoading, error } = useFlights();
  const flightsData = useFilteredFlights();

  if (isLoading) return <Spinner />;

  if (error)
    return (
      <div className="text-center text-sm text-error py-6">
        Failed to load flights.
      </div>
    );

  if (!flightsData.length)
    return (
      <div className="text-center text-sm text-muted py-6">
        No flights available.
      </div>
    );

  return (
    <Fragment>
      <article>
        <PriceTrendChart />
      </article>

      <article>
        <FlightsList />
      </article>
    </Fragment>
  );
};
