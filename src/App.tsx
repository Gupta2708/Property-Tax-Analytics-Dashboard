import { useMemo, useState } from "react";
import { BadgeCheck, Banknote, Building2, Clock3, Gauge, ShieldCheck, XCircle } from "lucide-react";
import rawProperties from "./data/properties.json";
import { ChatAssistant } from "./components/ChatAssistant";
import { DashboardCharts } from "./components/DashboardCharts";
import { Header } from "./components/Header";
import { InsightCard } from "./components/InsightCard";
import { KpiCard } from "./components/KpiCard";
import { PropertyTable } from "./components/PropertyTable";
import { TenantFilter } from "./components/TenantFilter";
import {
  filterByTenant,
  getApprovalRate,
  getCitySummaries,
  getCollectionEfficiency,
  getKpis,
  getMostPendingCity,
  getTenants,
  getTopCollectionCity,
} from "./lib/analytics";
import { formatINR, formatNumber, formatPercent } from "./lib/formatters";
import type { PropertyRecord } from "./types/property";

const properties = rawProperties as PropertyRecord[];

export default function App() {
  const [tenant, setTenant] = useState("All Cities");
  const tenants = useMemo(() => getTenants(properties), []);
  const filteredProperties = useMemo(() => filterByTenant(properties, tenant), [tenant]);
  const kpis = useMemo(() => getKpis(properties, tenant), [tenant]);
  const citySummaries = useMemo(() => getCitySummaries(properties), []);
  const topCollectionCity = useMemo(() => getTopCollectionCity(properties), []);
  const mostPendingCity = useMemo(() => getMostPendingCity(properties), []);
  const approvalRate = useMemo(() => getApprovalRate(properties, tenant), [tenant]);
  const rejectionRate = useMemo(() => (filteredProperties.length ? (kpis.rejected / filteredProperties.length) * 100 : 0), [filteredProperties.length, kpis.rejected]);
  const collectionEfficiency = useMemo(() => getCollectionEfficiency(properties, tenant), [tenant]);

  return (
    <div className="min-h-screen">
      <Header />
      <TenantFilter tenants={tenants} value={tenant} onChange={setTenant} />

      <main className="mx-auto max-w-7xl space-y-7 px-5 pb-4 pt-2 sm:px-8 lg:px-12">
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            title="Total Properties Registered"
            value={kpis.totalProperties}
            icon={Building2}
            tone="bg-indigo-100 text-indigo-700"
            detail={`${tenant} scope`}
          />
          <KpiCard
            title="Total Properties Approved"
            value={kpis.approved}
            icon={ShieldCheck}
            tone="bg-emerald-100 text-emerald-700"
            detail={`${formatPercent(approvalRate)} approval rate`}
          />
          <KpiCard
            title="Total Properties Rejected"
            value={kpis.rejected}
            icon={XCircle}
            tone="bg-rose-100 text-rose-700"
            detail={`${formatPercent(rejectionRate)} rejection rate`}
          />
          <KpiCard
            title="Total Collection"
            value={kpis.totalCollection}
            formatter={(value) => formatINR(value)}
            icon={Banknote}
            tone="bg-amber-100 text-amber-700"
            detail={`${formatPercent(collectionEfficiency)} collection efficiency`}
          />
        </section>

        <section className="grid gap-5 lg:grid-cols-3">
          <InsightCard
            title="Top collector"
            value={`${topCollectionCity.city} ${formatINR(topCollectionCity.collection)}`}
            description="Highest total collection among all ten city tenants."
            icon={BadgeCheck}
          />
          <InsightCard
            title="Pending pressure"
            value={`${mostPendingCity.city} ${formatNumber(mostPendingCity.pending)}`}
            description="Across all tenants, this city has the largest count of pending property records."
            icon={Clock3}
          />
          <InsightCard
            title="Current scope"
            value={`${tenant === "All Cities" ? "All tenants" : tenant} ${formatNumber(filteredProperties.length)}`}
            description="The filter updates KPIs, insights, property type mix, assistant context, and table rows."
            icon={Gauge}
          />
        </section>

        <DashboardCharts properties={properties} citySummaries={citySummaries} tenant={tenant} />
        <ChatAssistant data={filteredProperties} variant="embedded" />
        <PropertyTable data={properties} tenant={tenant} />
      </main>

      <ChatAssistant data={filteredProperties} />

      <footer className="border-t border-white/60 bg-white/50 px-5 py-8 text-center text-sm text-slate-600">
        Built for the NUDM Intern Technical Assessment. Frontend-only React dashboard using local UPYOG property tax data.
      </footer>
    </div>
  );
}
