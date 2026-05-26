import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { getPropertyTypeDistribution } from "../lib/analytics";
import { formatNumber } from "../lib/formatters";
import type { PropertyRecord } from "../types/property";
import { EmptyState } from "./EmptyState";

type Props = {
  data: PropertyRecord[];
  tenant: string;
};

const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#06b6d4", "#f43f5e", "#64748b"];

export function PropertyTypeDonut({ data, tenant }: Props) {
  const chartData = getPropertyTypeDistribution(data, tenant);
  if (!chartData.length) return <EmptyState title="No property type data" />;

  return (
    <div className="grid gap-4 sm:grid-cols-[1.2fr_1fr] sm:items-center">
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={68} outerRadius={104} paddingAngle={3}>
              {chartData.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [formatNumber(Number(value)), "Properties"]} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-3">
        {chartData.map((item, index) => (
          <div key={item.name} className="flex items-center justify-between gap-3 rounded-lg bg-white/70 px-3 py-2 text-sm">
            <span className="flex items-center gap-2 font-medium text-slate-700">
              <span className="h-3 w-3 rounded-full" style={{ background: COLORS[index % COLORS.length] }} />
              {item.name}
            </span>
            <span className="font-bold text-slate-950">{formatNumber(item.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
