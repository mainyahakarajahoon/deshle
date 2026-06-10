import { useCallback, useMemo, useState } from "react";
import type { City } from "../data/cities";
import { haversineKm, bearingDeg, compassFor, type Compass } from "../lib/geo";
import { heatFor, type Heat } from "../lib/colors";
import { cityId, dailyCity, findCity, istDateString, randomCity } from "../lib/daily";
import { loadProgress, recordResult, saveProgress } from "../lib/storage";

export type Mode = "daily" | "practice";
export type Status = "playing" | "won" | "gaveUp";

export interface ResolvedGuess {
  city: City;
  id: string;
  km: number;
  compass: Compass;
  heat: Heat;
  correct: boolean;
}

function resolve(city: City, target: City): ResolvedGuess {
  const id = cityId(city);
  const correct = id === cityId(target);
  const km = correct ? 0 : haversineKm(city.lat, city.lng, target.lat, target.lng);
  return {
    city,
    id,
    km,
    compass: compassFor(bearingDeg(city.lat, city.lng, target.lat, target.lng)),
    heat: heatFor(km, correct),
    correct,
  };
}

export function useGame(mode: Mode) {
  const today = istDateString();

  // Daily state is restored from localStorage so a refresh doesn't reset it.
  const [daily, setDaily] = useState(() => loadProgress(istDateString()));
  const [practiceTarget, setPracticeTarget] = useState<City>(() => randomCity());
  const [practiceGuessIds, setPracticeGuessIds] = useState<string[]>([]);
  const [practiceStatus, setPracticeStatus] = useState<Status>("playing");

  // If the device crosses midnight IST while the tab is open, a re-render
  // after any interaction picks up the fresh day.
  if (daily.date !== today) {
    setDaily(loadProgress(today));
  }

  const target = mode === "daily" ? dailyCity(today) : practiceTarget;
  const guessIds = mode === "daily" ? daily.guessIds : practiceGuessIds;
  const status: Status =
    mode === "daily"
      ? daily.solved
        ? "won"
        : daily.gaveUp
          ? "gaveUp"
          : "playing"
      : practiceStatus;

  const guesses = useMemo(
    () =>
      guessIds
        .map((id) => findCity(id))
        .filter((c): c is City => c !== undefined)
        .map((c) => resolve(c, target)),
    [guessIds, target]
  );

  const guessedIds = useMemo(() => new Set(guessIds), [guessIds]);

  const guess = useCallback(
    (city: City) => {
      if (status !== "playing") return;
      const id = cityId(city);
      if (guessedIds.has(id)) return;
      const correct = id === cityId(target);

      if (mode === "daily") {
        const next = {
          ...daily,
          guessIds: [...daily.guessIds, id],
          solved: correct,
        };
        setDaily(next);
        saveProgress(next);
        if (correct) recordResult(true, next.guessIds.length, today);
      } else {
        setPracticeGuessIds((prev) => [...prev, id]);
        if (correct) setPracticeStatus("won");
      }
    },
    [mode, status, guessedIds, target, daily, today]
  );

  const giveUp = useCallback(() => {
    if (status !== "playing") return;
    if (mode === "daily") {
      const next = { ...daily, gaveUp: true };
      setDaily(next);
      saveProgress(next);
      recordResult(false, next.guessIds.length, today);
    } else {
      setPracticeStatus("gaveUp");
    }
  }, [mode, status, daily, today]);

  const newPracticeRound = useCallback(() => {
    setPracticeTarget(randomCity());
    setPracticeGuessIds([]);
    setPracticeStatus("playing");
  }, []);

  return {
    today,
    target,
    guesses,
    guessedIds,
    status,
    guess,
    giveUp,
    newPracticeRound,
  };
}
