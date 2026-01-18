import { List } from "react-window";
import { useEffect, useState } from "react";
import { useFilteredFlights } from "@/features/filters/useFilteredFlights";
import { FlightCard } from "@/features/flights/FlightCard";

// Hook for window width
const useWindowWidth = () => {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return width;
};

export const FlightsList = () => {
  const flights = useFilteredFlights();
  const width = useWindowWidth();
  // responsive columns
  const columns = width >= 1024 ? 3 : width >= 768 ? 2 : 1;
  const rowCount = Math.ceil(flights.length / columns);
  const rowHeight = 165; // include padding

  const Row = ({
    index,
    style,
  }: {
    index: number;
    style: React.CSSProperties;
  }) => {
    const start = index * columns;
    const rowFlights = flights.slice(start, start + columns);

    return (
      <div style={style} className="flex gap-4 px-2 items-center">
        {rowFlights.map((flight) => (
          <div
            key={flight.id}
            className="shrink-0"
            style={{ width: `calc(${100 / columns}% - 1rem)` }}
          >
            <FlightCard flight={flight} />
          </div>
        ))}
      </div>
    );
  };

  return (
    <List<{}>
      rowComponent={Row}
      rowCount={rowCount}
      rowHeight={rowHeight}
      rowProps={{}}
      style={{ width: "100%", height: window.innerHeight * 0.8 }}
    />
  );
};
