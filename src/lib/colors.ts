/** Heat color for a guess, based on distance to the mystery city. */
export interface Heat {
  color: string;
  emoji: string;
  label: string;
}

export const HEAT_CORRECT: Heat = {
  color: "#22c55e",
  emoji: "🟩",
  label: "Correct!",
};

const SCALE: { maxKm: number; heat: Heat }[] = [
  { maxKm: 100, heat: { color: "#ef4444", emoji: "🟥", label: "< 100 km" } },
  { maxKm: 300, heat: { color: "#f97316", emoji: "🟧", label: "100–300 km" } },
  { maxKm: 700, heat: { color: "#eab308", emoji: "🟨", label: "300–700 km" } },
  { maxKm: 1500, heat: { color: "#22d3ee", emoji: "🟦", label: "700–1500 km" } },
  { maxKm: Infinity, heat: { color: "#1d4ed8", emoji: "🟦", label: "> 1500 km" } },
];

export function heatFor(km: number, correct = false): Heat {
  if (correct) return HEAT_CORRECT;
  return SCALE.find((s) => km < s.maxKm)!.heat;
}

/** Hot → cold, for the on-screen legend. */
export const LEGEND: Heat[] = [
  HEAT_CORRECT,
  ...SCALE.map((s) => s.heat),
];
