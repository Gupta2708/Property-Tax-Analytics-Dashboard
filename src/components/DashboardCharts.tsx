import { BarChart3, CircleDot, Columns3 } from "lucide-react";
import type { CitySummary, PropertyRecord } from "../types/property";
import { CollectionBarChart } from "./CollectionBarChart";
import { PropertyTypeDonut } from "./PropertyTypeDonut";
import { StatusGroupedChart } from "./StatusGroupedChart";

type Props = {
  properties: PropertyRecord[];
  citySummaries: CitySummary[];
  tenant: string;
};

function ChartCard({ title, subtitle, icon: Icon, children }: { title: string; subtitle: string; icon: typeof BarChart3; children: React.ReactNode }) {
  return (
    <article className="glass-card rounded-xl p-5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-slate-950">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        </div>
        <div className="rounded-lg bg-indigo-50 p-2 text-indigo-700">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {children}
    </article>
  );
}

export function DashboardCharts({ properties, citySummaries, tenant }: Props) {
  return (
    <section className="grid gap-5 lg:grid-cols-2">
      <ChartCard title="Total Collection by City" subtitle="All 10 tenants shown side by side for comparison." icon={BarChart3}>
        <CollectionBarChart data={citySummaries} tenant={tenant} />
      </ChartCard>
      <ChartCard title="Approval Pipeline by City" subtitle="Approved, rejected, and pending record counts across tenants." icon={Columns3}>
        <StatusGroupedChart data={properties} />
      </ChartCard>
      <div className="lg:col-span-2">
        <ChartCard title="Property Type Distribution" subtitle={`Distribution for ${tenant === "All Cities" ? "all cities" : tenant}.`} icon={CircleDot}>
          <PropertyTypeDonut data={properties} tenant={tenant} />
        </ChartCard>
      </div>
    </section>
  );
}
