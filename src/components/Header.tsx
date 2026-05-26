import { BrainCircuit, Building2, Filter, Layers3 } from "lucide-react";
import { motion } from "framer-motion";

export function Header() {
  const chips = [
    { icon: Building2, label: "1,000 property records" },
    { icon: Layers3, label: "10 tenants" },
    { icon: Filter, label: "Live tenant filter" },
    { icon: BrainCircuit, label: "AI data assistant" },
  ];

  return (
    <header className="relative overflow-hidden rounded-b-[2rem] bg-slate-950 px-5 py-10 text-white shadow-2xl sm:px-8 sm:py-11 lg:px-12">
      <div className="absolute inset-0 grid-overlay opacity-20" />
      <motion.div
        className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-emerald-400/25 blur-3xl"
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 7, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-28 left-10 h-80 w-80 rounded-full bg-indigo-500/25 blur-3xl"
        animate={{ x: [0, 24, 0], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">UPYOG Property Tax Analytics</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-200 sm:text-lg">
            A multi-tenant dashboard for tracking registrations, approvals, rejections, and tax collections across 10 Indian cities.
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          {chips.map(({ icon: Icon, label }) => (
            <span key={label} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-100">
              <Icon className="h-4 w-4 text-emerald-200" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
