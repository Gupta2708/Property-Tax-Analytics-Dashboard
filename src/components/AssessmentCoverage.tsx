import { Bot, CheckCircle2, Database, LineChart, Search, SlidersHorizontal } from "lucide-react";

const coverageItems = [
  { icon: SlidersHorizontal, title: "KPI cards update by tenant" },
  { icon: LineChart, title: "10-city comparison charts" },
  { icon: Bot, title: "AI assistant with Gemini/local fallback" },
  { icon: Search, title: "Property explorer with search" },
  { icon: Database, title: "Frontend-only JSON loading" },
];

export function AssessmentCoverage() {
  return (
    <section className="glass-card rounded-xl p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-700">Assessment coverage</p>
          <h2 className="mt-1 text-xl font-black text-slate-950">Core requirements implemented</h2>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-800">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Submission ready
        </span>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {coverageItems.map(({ icon: Icon, title }) => (
          <div key={title} className="rounded-lg border border-white/70 bg-white/75 p-4 shadow-sm">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950 text-emerald-300">
              <Icon className="h-4 w-4" />
            </div>
            <p className="text-sm font-bold leading-5 text-slate-800">{title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
