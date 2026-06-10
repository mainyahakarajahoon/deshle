import { useState } from "react";
import type { City } from "../data/cities";
import type { Mode, ResolvedGuess, Status } from "../hooks/useGame";
import { dayNumber } from "../lib/daily";

interface Props {
  mode: Mode;
  status: Status;
  target: City;
  guesses: ResolvedGuess[];
  today: string;
  onNewRound: () => void;
}

function buildShareText(guesses: ResolvedGuess[], today: string): string {
  const squares = guesses.map((g) => g.heat.emoji).join("");
  const url = window.location.origin + window.location.pathname;
  return `Deshle #${dayNumber(today)} — solved in ${guesses.length} ${
    guesses.length === 1 ? "guess" : "guesses"
  }\n${squares}\n${url}`;
}

export default function ResultPanel({
  mode,
  status,
  target,
  guesses,
  today,
  onNewRound,
}: Props) {
  const [copied, setCopied] = useState(false);

  if (status === "playing") return null;

  const share = async () => {
    const text = buildShareText(guesses, today);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy your result:", text);
    }
  };

  return (
    <div
      className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center ${
        status === "won"
          ? "border-green-700/60 bg-green-950/40"
          : "border-slate-700 bg-slate-900"
      }`}
    >
      {status === "won" ? (
        <>
          <p className="text-lg font-bold text-green-300">
            🎉 {target.name}, {target.state}
          </p>
          <p className="text-sm text-slate-300">
            Solved in {guesses.length}{" "}
            {guesses.length === 1 ? "guess" : "guesses"}
            {mode === "daily" ? " — come back tomorrow!" : ""}
          </p>
        </>
      ) : (
        <>
          <p className="text-lg font-bold text-slate-200">
            The mystery city was {target.name}, {target.state}
          </p>
          <p className="text-sm text-slate-400">
            {mode === "daily" ? "Better luck tomorrow!" : "Try another round!"}
          </p>
        </>
      )}
      <div className="mt-1 flex gap-2">
        {mode === "daily" && status === "won" && (
          <button
            type="button"
            onClick={share}
            className="rounded-lg bg-green-600 px-5 py-2 text-sm font-semibold text-white hover:bg-green-500"
          >
            {copied ? "Copied!" : "Share"}
          </button>
        )}
        {mode === "practice" && (
          <button
            type="button"
            onClick={onNewRound}
            className="rounded-lg bg-cyan-600 px-5 py-2 text-sm font-semibold text-white hover:bg-cyan-500"
          >
            New round
          </button>
        )}
      </div>
    </div>
  );
}
