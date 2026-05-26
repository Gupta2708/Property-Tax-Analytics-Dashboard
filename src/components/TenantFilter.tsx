import { MapPinned } from "lucide-react";

type TenantFilterProps = {
  tenants: string[];
  value: string;
  onChange: (tenant: string) => void;
};

const orderedTenants = ["Delhi", "Mumbai", "Pune", "Bengaluru", "Chennai", "Hyderabad", "Ahmedabad", "Kolkata", "Jaipur", "Lucknow"];

export function TenantFilter({ tenants, value, onChange }: TenantFilterProps) {
  const options = orderedTenants.filter((tenant) => tenants.includes(tenant));

  return (
    <section className="sticky top-3 z-40 mx-auto mt-5 mb-3 max-w-7xl px-5 sm:px-8 lg:top-4 lg:mt-5 lg:mb-3 lg:px-12">
      <div className="glass-card flex flex-col gap-3 rounded-xl p-3 ring-1 ring-white/70 transition-shadow sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-700">Tenant scope</p>
          <p className="mt-0.5 text-sm text-slate-600">KPIs, insights, property type mix, chat context, and table update instantly.</p>
        </div>
        <label className="flex min-w-64 items-center gap-3 rounded-lg border border-indigo-100 bg-white px-4 py-2.5 shadow-sm">
          <MapPinned className="h-5 w-5 text-indigo-600" />
          <select className="w-full bg-transparent font-semibold text-slate-800 outline-none" value={value} onChange={(event) => onChange(event.target.value)}>
            <option>All Cities</option>
            {options.map((tenant) => (
              <option key={tenant}>{tenant}</option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}
