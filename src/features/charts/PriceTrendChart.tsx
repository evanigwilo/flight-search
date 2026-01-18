import { useFilteredFlights } from "@/features/filters/useFilteredFlights";
import { getCheapest, getFastest, getBestValue } from "@/lib/utils";
import { InsightCard } from "@/features/flights/InsightCard";
import { ChartCard } from "@/features/charts/ChartCard";
import { BarChartBlock } from "@/features/charts/BarChartBlock";
import { LineChartBlock } from "@/features/charts/LineChartBlock";
import { AmadeusFlight } from "@/lib/api";

function buildHistogram(flights: AmadeusFlight[]) {
  const bins: Record<number, number> = {};
  flights.forEach((f) => {
    const bucket = Math.floor(f.price / 50) * 50;
    bins[bucket] = (bins[bucket] || 0) + 1;
  });

  return Object.entries(bins)
    .map(([price, count]) => ({ price: Number(price), count }))
    .sort((a, b) => a.price - b.price);
}

export const PriceTrendChart = () => {
  const flights = useFilteredFlights();
  if (!flights.length) return null;

  const histogram = buildHistogram(flights);
  const trend = flights
    .sort(
      (a, b) =>
        new Date(a.departure).getTime() - new Date(b.departure).getTime()
    )
    .map((f) => ({ date: f.departure, price: f.price }));

  const cheapest = getCheapest(flights);
  const fastest = getFastest(flights);
  const bestValue = getBestValue(flights);

  const confidence =
    cheapest.price < bestValue.price * 0.9
      ? "Great Deal"
      : cheapest.price < bestValue.price * 1.1
      ? "Fair Price"
      : "High Price";

  return (
    <section className="rounded-xl border border-border bg-surface p-6 shadow-sm">
      <header className="mb-5 flex flex-col md:flex-row items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-secondary">
            Price Insights
          </h2>
          <p className="text-sm text-muted">
            Understand market pricing before you book.
          </p>
        </div>

        <div className="flex gap-2 mt-2 md:mt-0">
          <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success whitespace-nowrap">
            {confidence}
          </span>
        </div>
      </header>

      {/* Badges */}
      <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-3">
        <InsightCard label="Cheapest" flight={cheapest} />
        <InsightCard label="Fastest" flight={fastest} />
        <InsightCard label="Best Value" flight={bestValue} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartCard title="Price Distribution">
          <BarChartBlock data={histogram} />
        </ChartCard>

        <ChartCard title="Price Trend">
          <LineChartBlock data={trend} />
        </ChartCard>
      </div>
    </section>
  );
};
