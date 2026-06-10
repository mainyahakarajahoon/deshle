import { LEGEND } from "../lib/colors";

export default function Legend() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-400">
      {[...LEGEND].reverse().map((h) => (
        <span key={h.label} className="flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: h.color }}
          />
          {h.label}
        </span>
      ))}
    </div>
  );
}
