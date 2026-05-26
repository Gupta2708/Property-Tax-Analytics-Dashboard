import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { PropertyRecord } from "../types/property";
import { getStatusCountsByCity } from "../lib/analytics";
import { formatNumber } from "../lib/formatters";
import { EmptyState } from "./EmptyState";

type Props = { data: PropertyRecord[] };

export function StatusGroupedChart({ data }: Props) {
  const chartData = getStatusCountsByCity(data);
  if (!chartData.length) return <EmptyState title="No status data" />;

  return (
    <div className="h-80 min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 12, left: 2, bottom: 18 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis dataKey="city" interval={0} angle={-20} textAnchor="end" height={76} tick={{ fontSize: 13, fill: "#334155", fontWeight: 600 }} />
          <YAxis width={48} tick={{ fontSize: 13, fill: "#334155", fontWeight: 600 }} />
          <Tooltip
            formatter={(value) => [formatNumber(Number(value)), "Properties"]}
            labelStyle={{ color: "#0f172a", fontWeight: 800 }}
            contentStyle={{ borderRadius: 12, border: "1px solid #cbd5e1", boxShadow: "0 14px 40px rgba(15, 23, 42, 0.12)" }}
          />
          <Legend />
          <Bar dataKey="Approved" fill="#10b981" radius={[8, 8, 0, 0]} />
          <Bar dataKey="Rejected" fill="#f43f5e" radius={[8, 8, 0, 0]} />
          <Bar dataKey="Pending" fill="#f59e0b" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
