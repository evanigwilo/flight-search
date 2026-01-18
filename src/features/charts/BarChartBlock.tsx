import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  TooltipProps,
} from "recharts";
import {
  ValueType,
  NameType,
} from "recharts/types/component/DefaultTooltipContent";

interface BarChartBlockProps {
  data: { price: number; count: number }[];
}

export const BarChartBlock = ({ data }: BarChartBlockProps) => {
  // Custom tooltip for modern UX
  const CustomTooltip = ({
    active,
    payload,
  }: TooltipProps<ValueType, NameType>) => {
    if (active && payload && payload.length) {
      const { price, count } = payload[0].payload as {
        price: number;
        count: number;
      };
      return (
        <div className="bg-surface border border-border shadow-md rounded-md px-3 py-2 text-sm text-neutral-900">
          <div className="font-semibold">Price: ${price}</div>
          <div>Flights: {count}</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis
            dataKey="price"
            tick={{ fill: "#6B7280", fontSize: 12 }} // text-neutral-500
            axisLine={{ stroke: "#E5E7EB" }} // border-border
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#6B7280", fontSize: 12 }} // text-neutral-500
            axisLine={{ stroke: "#E5E7EB" }} // border-border
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="count"
            radius={[6, 6, 0, 0]}
            className="cursor-pointer fill-primary"
            animationDuration={500}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
