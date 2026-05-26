import { SearchX } from "lucide-react";

export function EmptyState({ title = "No records found", message = "Try changing the city filter or search term." }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white/60 p-8 text-center text-slate-600">
      <SearchX className="mb-3 h-8 w-8 text-slate-400" />
      <p className="font-semibold text-slate-800">{title}</p>
      <p className="mt-1 max-w-md text-sm">{message}</p>
    </div>
  );
}
