import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { filterByTenant } from "../lib/analytics";
import { formatINR, formatNumber } from "../lib/formatters";
import type { PropertyRecord } from "../types/property";
import { EmptyState } from "./EmptyState";

type Props = {
  data: PropertyRecord[];
  tenant: string;
};

const statusClasses = {
  Approved: "bg-emerald-100 text-emerald-800",
  Rejected: "bg-rose-100 text-rose-800",
  Pending: "bg-amber-100 text-amber-800",
};

const rowsPerPageOptions = [10, 20, 50];

export function PropertyTable({ data, tenant }: Props) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(20);

  useEffect(() => {
    setPage(1);
  }, [search, tenant, rowsPerPage]);

  const filtered = useMemo(() => {
    const scoped = filterByTenant(data, tenant);
    const q = search.toLowerCase().trim();
    if (!q) return scoped;
    return scoped.filter((item) =>
      [item.property_id, item.owner_name, item.address, item.tenant, item.property_type, item.ward]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [data, search, tenant]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const safePage = Math.min(page, totalPages);
  const startIndex = filtered.length ? (safePage - 1) * rowsPerPage : 0;
  const endIndex = Math.min(startIndex + rowsPerPage, filtered.length);
  const visible = filtered.slice(startIndex, endIndex);
  const rangeText = filtered.length
    ? `Showing ${formatNumber(startIndex + 1)}-${formatNumber(endIndex)} of ${formatNumber(filtered.length)} records`
    : "Showing 0 records";

  return (
    <section className="glass-card rounded-xl p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-950">Property Explorer</h2>
          <p className="mt-1 text-sm font-medium text-slate-600">{rangeText}</p>
        </div>
        <label className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 md:min-w-96">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search ID, owner, address, city..."
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
      </div>

      <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-white">
        {visible.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.14em] text-slate-600">
                <tr>
                  <th className="px-4 py-3">Property ID</th>
                  <th className="px-4 py-3">City</th>
                  <th className="px-4 py-3">Owner</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Ward</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Collection</th>
                  <th className="px-4 py-3">Registration Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visible.map((item) => (
                  <tr key={item.property_id} className="transition hover:bg-indigo-50/60">
                    <td className="px-4 py-3 font-bold text-slate-900">{item.property_id}</td>
                    <td className="px-4 py-3 text-slate-700">{item.tenant}</td>
                    <td className="px-4 py-3 text-slate-700">{item.owner_name}</td>
                    <td className="px-4 py-3 text-slate-700">{item.property_type}</td>
                    <td className="px-4 py-3 text-slate-700">{item.ward}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusClasses[item.status]}`}>{item.status}</span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-900">{formatINR(item.collection_inr, 2)}</td>
                    <td className="px-4 py-3 text-slate-700">{new Date(item.registration_date).toLocaleDateString("en-IN")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-6">
            <EmptyState />
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-white/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <span className="font-semibold">Rows per page</span>
          <select
            value={rowsPerPage}
            onChange={(event) => setRowsPerPage(Number(event.target.value))}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-800 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          >
            {rowsPerPageOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="text-sm font-medium text-slate-600">
            Page {formatNumber(safePage)} of {formatNumber(totalPages)}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={safePage === 1}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              disabled={safePage === totalPages}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
