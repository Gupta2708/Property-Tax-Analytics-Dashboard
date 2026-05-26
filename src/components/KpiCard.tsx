import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedNumber } from "./AnimatedNumber";

type KpiCardProps = {
  title: string;
  value: number;
  icon: LucideIcon;
  tone: string;
  formatter?: (value: number) => string;
  detail: string;
};

export function KpiCard({ title, value, icon: Icon, tone, formatter, detail }: KpiCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="glass-card rounded-xl p-5 transition"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-600">{title}</p>
          <p className="mt-3 break-words text-3xl font-black leading-tight text-slate-950 xl:text-[2.15rem]">
            <AnimatedNumber value={value} formatter={formatter} />
          </p>
          <p className="mt-2 text-sm font-medium text-slate-600">{detail}</p>
        </div>
        <div className={`shrink-0 rounded-lg p-2.5 ${tone}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </motion.article>
  );
}
