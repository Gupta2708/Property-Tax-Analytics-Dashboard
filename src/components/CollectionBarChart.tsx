import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatINR } from "../lib/formatters";
import type { CitySummary } from "../types/property";
import { EmptyState } from "./EmptyState";

type Props = {
  data: CitySummary[];
  tenant: string;
};

export function CollectionBarChart({ data, tenant }: Props) {
  if (!data.length) return <EmptyState title="No collection data" />;
  const hasTenantHighlight = tenant !== "All Cities";

  return (
    <div className="h-80 min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 12, left: 2, bottom: 18 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis dataKey="city" interval={0} angle={-20} textAnchor="end" height={76} tick={{ fontSize: 13, fill: "#334155", fontWeight: 600 }} />
          <YAxis tickFormatter={(value) => `INR ${Math.round(Number(value) / 1000)}k`} width={78} tick={{ fontSize: 13, fill: "#334155", fontWeight: 600 }} />
          <Tooltip
            cursor={{ fill: "rgba(99, 102, 241, 0.08)" }}
            formatter={(value) => [formatINR(Number(value)), "Collection"]}
            labelStyle={{ color: "#0f172a", fontWeight: 800 }}
            contentStyle={{ borderRadius: 12, border: "1px solid #cbd5e1", boxShadow: "0 14px 40px rgba(15, 23, 42, 0.12)" }}
          />
          <Bar dataKey="collection" fill="#4f46e5" radius={[10, 10, 0, 0]}>
            {data.map((entry) => (
              <Cell
                key={entry.city}
                fill={hasTenantHighlight && entry.city === tenant ? "#059669" : "#4f46e5"}
                opacity={hasTenantHighlight && entry.city !== tenant ? 0.32 : 1}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
