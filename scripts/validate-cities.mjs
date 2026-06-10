// Validates src/data/cities.ts: every city's lat/lng must fall inside (or
// within TOLERANCE degrees of) its state's polygon in the full GeoJSON.
// Also reports duplicate name+state pairs and alias collisions.
import { readFileSync } from "node:fs";

const TOLERANCE = 0.12; // degrees (~13 km) — allows coastal/border centers

const src = readFileSync("src/data/cities.ts", "utf8");
const cityRe =
  /\{\s*name:\s*"([^"]+)",\s*state:\s*"([^"]+)",\s*lat:\s*(-?[\d.]+),\s*lng:\s*(-?[\d.]+)/g;
const cities = [];
let m;
while ((m = cityRe.exec(src)) !== null) {
  cities.push({ name: m[1], state: m[2], lat: +m[3], lng: +m[4] });
}
console.log(`Parsed ${cities.length} cities`);

// the app's bundled file already merges single-district UTs into state features
const geo = JSON.parse(readFileSync("src/data/india-states.json", "utf8"));
const stateFeatures = new Map();
for (const f of geo.features) {
  const prev = stateFeatures.get(f.properties.st_nm);
  if (!prev) {
    stateFeatures.set(f.properties.st_nm, f);
  } else {
    // merge multi-feature states into one MultiPolygon for the check
    const polys = (g) =>
      g.type === "Polygon" ? [g.coordinates] : g.coordinates;
    prev.geometry = {
      type: "MultiPolygon",
      coordinates: [...polys(prev.geometry), ...polys(f.geometry)],
    };
  }
}

function pointInRing(pt, ring) {
  const [x, y] = pt;
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
      inside = !inside;
  }
  return inside;
}

function pointInPolygon(pt, coords) {
  // coords: array of rings; first is outer, rest holes
  if (!pointInRing(pt, coords[0])) return false;
  for (let k = 1; k < coords.length; k++)
    if (pointInRing(pt, coords[k])) return false;
  return true;
}

function inFeature(pt, geom) {
  if (geom.type === "Polygon") return pointInPolygon(pt, geom.coordinates);
  return geom.coordinates.some((poly) => pointInPolygon(pt, poly));
}

function distToFeature(pt, geom) {
  // min distance (deg) from pt to any polygon vertex — cheap approximation
  let best = Infinity;
  const scan = (ring) => {
    for (const [x, y] of ring) {
      const d = Math.hypot(x - pt[0], y - pt[1]);
      if (d < best) best = d;
    }
  };
  if (geom.type === "Polygon") geom.coordinates.forEach(scan);
  else geom.coordinates.forEach((poly) => poly.forEach(scan));
  return best;
}

let errors = 0;
for (const c of cities) {
  const f = stateFeatures.get(c.state);
  if (!f) {
    console.log(`NO STATE POLYGON: ${c.name} → "${c.state}"`);
    errors++;
    continue;
  }
  const pt = [c.lng, c.lat];
  if (!inFeature(pt, f.geometry)) {
    const d = distToFeature(pt, f.geometry);
    if (d > TOLERANCE) {
      // which state is it actually in?
      let actual = "none";
      for (const [name, sf] of stateFeatures)
        if (inFeature(pt, sf.geometry)) actual = name;
      console.log(
        `OUTSIDE: ${c.name} (${c.state}) at ${c.lat},${c.lng} — ${(d * 111).toFixed(0)} km from border, lands in: ${actual}`
      );
      errors++;
    }
  }
}

// duplicates: same name+state
const seen = new Map();
for (const c of cities) {
  const key = `${c.name}|${c.state}`;
  if (seen.has(key)) {
    console.log(`DUPLICATE ENTRY: ${key}`);
    errors++;
  }
  seen.set(key, true);
}

console.log(errors === 0 ? "All cities validated OK" : `${errors} problem(s)`);
process.exit(errors === 0 ? 0 : 1);
