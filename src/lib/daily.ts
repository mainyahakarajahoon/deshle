import { CITIES, type City } from "../data/cities";

const IST_OFFSET_MS = 5.5 * 3600 * 1000;

/** Current date in IST as "YYYY-MM-DD". The game resets at midnight IST. */
export function istDateString(now: Date = new Date()): string {
  return new Date(now.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);
}

/** Game #1 is 2026-06-10 (IST). */
const EPOCH_UTC = Date.UTC(2026, 5, 10);

export function dayNumber(dateStr: string): number {
  const [y, m, d] = dateStr.split("-").map(Number);
  return Math.floor((Date.UTC(y, m - 1, d) - EPOCH_UTC) / 86400000) + 1;
}

/** FNV-1a — deterministic, so everyone gets the same mystery city. */
function hash(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function dailyCity(dateStr: string): City {
  return CITIES[hash(`deshle:${dateStr}`) % CITIES.length];
}

/** Practice mode only — never used for the daily answer. */
export function randomCity(): City {
  return CITIES[Math.floor(Math.random() * CITIES.length)];
}

/** Stable id; names alone are not unique (e.g. Bilaspur HP vs Chhattisgarh). */
export function cityId(c: City): string {
  return `${c.name}|${c.state}`;
}

const BY_ID = new Map(CITIES.map((c) => [cityId(c), c]));

export function findCity(id: string): City | undefined {
  return BY_ID.get(id);
}
