import type { LucideIcon } from "lucide-react";

type InsightCardProps = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
};

export function InsightCard({ title, value, description, icon: Icon }: InsightCardProps) {
  return (
    <article className="glass-card rounded-xl p-5">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-slate-950 p-2 text-emerald-300">
          <Icon className="h-5 w-5" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">{title}</p>
      </div>
      <p className="mt-4 text-2xl font-black text-slate-950">{value}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}
