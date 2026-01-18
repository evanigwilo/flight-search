import { AmadeusFlight } from "@/lib/api";

export const InsightCard = ({
  label,
  flight,
}: {
  label: string;
  flight: AmadeusFlight;
}) => (
  <article className="rounded-lg border border-border bg-surface p-4 shadow-sm">
    <h3 className="text-sm font-semibold text-muted">{label}</h3>
    <p className="mt-1 text-xl font-bold text-secondary">${flight.price}</p>
    <p className="text-xs text-muted">
      {flight.airline} · {flight.stops} stops ·{" "}
      {Math.round(flight.durationMin / 60)}h
    </p>
  </article>
);
