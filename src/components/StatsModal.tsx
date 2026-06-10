import Modal from "./Modal";
import type { Stats } from "../lib/storage";

const BUCKETS = ["1", "2", "3", "4", "5", "6", "7", "8+"];

export default function StatsModal({
  stats,
  onClose,
}: {
  stats: Stats;
  onClose: () => void;
}) {
  const winRate = stats.played > 0 ? Math.round((stats.won / stats.played) * 100) : 0;
  const maxCount = Math.max(1, ...BUCKETS.map((b) => stats.dist[b] ?? 0));

  return (
    <Modal title="Statistics" onClose={onClose}>
      <div className="mb-5 grid grid-cols-4 gap-2 text-center">
        {[
          [stats.played, "Played"],
          [`${winRate}%`, "Win rate"],
          [stats.currentStreak, "Streak"],
          [stats.maxStreak, "Max streak"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-xl bg-slate-800/60 p-2">
            <div className="text-2xl font-bold tabular-nums">{value}</div>
            <div className="text-[11px] text-slate-400">{label}</div>
          </div>
        ))}
      </div>
      <h3 className="mb-2 text-sm font-semibold text-slate-300">
        Guess distribution
      </h3>
      <div className="flex flex-col gap-1">
        {BUCKETS.map((b) => {
          const count = stats.dist[b] ?? 0;
          return (
            <div key={b} className="flex items-center gap-2 text-sm">
              <span className="w-6 text-right tabular-nums text-slate-400">{b}</span>
              <div className="flex-1">
                <div
                  className="flex min-w-6 items-center justify-end rounded bg-cyan-600 px-1.5 py-0.5 text-xs font-semibold tabular-nums"
                  style={{ width: `${Math.max(8, (count / maxCount) * 100)}%` }}
                >
                  {count}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-slate-500">
        Stats count daily games only. Giving up ends your streak.
      </p>
    </Modal>
  );
}
