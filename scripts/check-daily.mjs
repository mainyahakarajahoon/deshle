// Sanity check: the daily pick is deterministic and matches in-game clues.
import { readFileSync } from "node:fs";

const src = readFileSync("src/data/cities.ts", "utf8");
const re =
  /\{\s*name:\s*"([^"]+)",\s*state:\s*"([^"]+)",\s*lat:\s*(-?[\d.]+),\s*lng:\s*(-?[\d.]+)/g;
const cities = [];
let m;
while ((m = re.exec(src)) !== null)
  cities.push({ name: m[1], state: m[2], lat: +m[3], lng: +m[4] });

function hash(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

const date = process.argv[2] ?? "2026-06-10";
const t = cities[hash(`deshle:${date}`) % cities.length];
const ita = cities.find((c) => c.name === "Itanagar");
const R = 6371;
const r = (x) => (x * Math.PI) / 180;
const d =
  2 *
  R *
  Math.asin(
    Math.sqrt(
      Math.sin(r(t.lat - ita.lat) / 2) ** 2 +
        Math.cos(r(ita.lat)) * Math.cos(r(t.lat)) * Math.sin(r(t.lng - ita.lng) / 2) ** 2
    )
  );
console.log("distance from Itanagar:", d.toFixed(1), "km (UI showed 56 km)");
console.log(
  "deterministic:",
  t === cities[hash(`deshle:${date}`) % cities.length]
);
// next 7 days hit distinct indices?
const idx = new Set();
for (let i = 0; i < 7; i++) {
  const dt = new Date(Date.UTC(2026, 5, 10) + i * 86400000).toISOString().slice(0, 10);
  idx.add(hash(`deshle:${dt}`) % cities.length);
}
console.log("distinct answers over next 7 days:", idx.size);
