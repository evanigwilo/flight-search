import {
  LineChart,
  Line,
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
import { format } from "date-fns";

interface LineChartBlockProps {
  data: { date: string; price: number }[];
}

export const LineChartBlock = ({ data }: LineChartBlockProps) => {
  // Custom tooltip for modern UX
  const CustomTooltip = ({
    active,
    payload,
  }: TooltipProps<ValueType, NameType>) => {
    if (active && payload && payload.length) {
      const { date, price } = payload[0].payload as {
        date: string;
        price: number;
      };
      return (
        <div className="bg-surface border border-border shadow-md rounded-md px-3 py-2 text-sm text-neutral-900">
          <div className="font-semibold">Price: ${price}</div>
          <div className="text-neutral-500 text-xs">
            {format(new Date(date), "MMM d, yyyy hh:mm a")}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis
            dataKey="date"
            tick={{ fill: "#6B7280", fontSize: 12 }} // text-neutral-500
            axisLine={{ stroke: "#E5E7EB" }} // border-border
            tickLine={false}
            tickFormatter={(d: string) => format(new Date(d), "hh:mm a")}
          />
          <YAxis
            tick={{ fill: "#6B7280", fontSize: 12 }} // text-neutral-500
            axisLine={{ stroke: "#E5E7EB" }} // border-border
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#1E40AF" // primary token
            strokeWidth={3}
            dot={false}
            animationDuration={700}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
