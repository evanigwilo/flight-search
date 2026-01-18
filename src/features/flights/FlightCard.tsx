import clsx from "clsx";
import { FaPlaneDeparture, FaClock } from "react-icons/fa"; // small icons for stops & duration
import { AmadeusFlight } from "@/lib/api";
import { useSelectedFlight } from "@/features/selection/useSelectedFlight";
import { Button } from "@/components/ui/Button";

export const FlightCard = ({ flight }: { flight: AmadeusFlight }) => {
  const selectFlight = useSelectedFlight((s) => s.selectFlight);
  const hours = Math.floor(flight.durationMin / 60);
  const minutes = flight.durationMin % 60;

  return (
    <article
      className={clsx(
        "flex flex-col justify-between rounded-lg border border-neutral-200",
        "bg-neutral-50 p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
      )}
    >
      {/* Airline & Price */}
      <header className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-neutral-800">
          {flight.airline}
        </h2>
        <p className="text-secondary font-bold text-lg">
          ${flight.price.toFixed(2)}
        </p>
      </header>

      {/* Flight Info */}
      <section className="flex justify-between mb-3">
        <div className="flex items-center gap-2 text-neutral-600 text-sm">
          <FaPlaneDeparture className="text-primary" />
          <span className="font-medium">
            {flight.stops} {flight.stops === 1 ? "Stop" : "Stops"}
          </span>
        </div>
        <div className="flex items-center gap-2 text-neutral-600 text-sm">
          <FaClock className="text-primary" />
          <span className="font-medium">
            {hours}h {minutes}m
          </span>
        </div>
      </section>

      {/* Call to Action */}
      <footer>
        <Button
          size="md"
          onClick={() => selectFlight(flight)}
          className="w-full"
        >
          Select Flight
        </Button>
      </footer>
    </article>
  );
};
