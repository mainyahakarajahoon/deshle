import { useState } from "react";
import Header from "./components/Header";
import MapView from "./components/MapView";
import SearchBox from "./components/SearchBox";
import GuessList from "./components/GuessList";
import Legend from "./components/Legend";
import ResultPanel from "./components/ResultPanel";
import HowToModal from "./components/HowToModal";
import StatsModal from "./components/StatsModal";
import { useGame, type Mode } from "./hooks/useGame";
import { dayNumber } from "./lib/daily";
import { loadStats } from "./lib/storage";

const HOWTO_SEEN_KEY = "deshle:howto-seen";

export default function App() {
  const [mode, setMode] = useState<Mode>("daily");
  const game = useGame(mode);
  const [showHowTo, setShowHowTo] = useState(() => {
    try {
      return localStorage.getItem(HOWTO_SEEN_KEY) === null;
    } catch {
      return true;
    }
  });
  const [showStats, setShowStats] = useState(false);

  const closeHowTo = () => {
    setShowHowTo(false);
    try {
      localStorage.setItem(HOWTO_SEEN_KEY, "1");
    } catch {
      // ignore
    }
  };

  const over = game.status !== "playing";

  return (
    <div className="flex min-h-full flex-col">
      <Header onHowTo={() => setShowHowTo(true)} onStats={() => setShowStats(true)} />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-3 px-3 py-3 pb-10">
        {/* Mode switch + day label */}
        <div className="flex items-center justify-between">
          <div className="flex overflow-hidden rounded-lg border border-slate-700 text-sm">
            {(["daily", "practice"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3.5 py-1.5 font-medium capitalize ${
                  mode === m
                    ? "bg-cyan-600 text-white"
                    : "bg-slate-900 text-slate-400 hover:text-slate-200"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <span className="text-sm text-slate-400">
            {mode === "daily" ? `Deshle #${dayNumber(game.today)}` : "Practice round"}
          </span>
        </div>

        <div className="h-[46vh] min-h-[320px] overflow-hidden rounded-xl border border-slate-800">
          <MapView guesses={game.guesses} revealed={over ? game.target : null} />
        </div>

        <Legend />

        {over ? (
          <ResultPanel
            mode={mode}
            status={game.status}
            target={game.target}
            guesses={game.guesses}
            today={game.today}
            onNewRound={game.newPracticeRound}
          />
        ) : (
          <SearchBox
            guessedIds={game.guessedIds}
            disabled={over}
            onGuess={game.guess}
          />
        )}

        <GuessList guesses={game.guesses} />

        {!over && game.guesses.length > 0 && (
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Reveal the mystery city? This ends today's game.")) {
                game.giveUp();
              }
            }}
            className="self-center text-sm text-slate-500 underline-offset-2 hover:text-slate-300 hover:underline"
          >
            Give up
          </button>
        )}
      </main>

      {showHowTo && <HowToModal onClose={closeHowTo} />}
      {showStats && <StatsModal stats={loadStats()} onClose={() => setShowStats(false)} />}
    </div>
  );
}
