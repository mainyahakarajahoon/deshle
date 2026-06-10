import type { ResolvedGuess } from "../hooks/useGame";

export default function GuessList({ guesses }: { guesses: ResolvedGuess[] }) {
  if (guesses.length === 0) return null;
  return (
    <ol className="flex flex-col gap-1.5">
      {[...guesses].reverse().map((g, i) => (
        <li
          key={g.id}
          className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2"
          style={{ borderLeft: `5px solid ${g.heat.color}` }}
        >
          <span className="w-5 shrink-0 text-right text-xs tabular-nums text-slate-500">
            {guesses.length - i}
          </span>
          <span className="min-w-0 flex-1 truncate">
            <span className="font-medium">{g.city.name}</span>
            <span className="ml-1.5 text-xs text-slate-400">{g.city.state}</span>
          </span>
          {g.correct ? (
            <span className="shrink-0 text-sm font-semibold text-green-400">
              Correct! 🎉
            </span>
          ) : (
            <>
              <span className="shrink-0 text-sm tabular-nums">
                {Math.round(g.km).toLocaleString("en-IN")} km
              </span>
              <span
                className="w-12 shrink-0 text-right text-sm text-slate-300"
                title={`The mystery city is to the ${g.compass.label}`}
              >
                {g.compass.arrow} {g.compass.label}
              </span>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
