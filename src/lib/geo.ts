const EARTH_RADIUS_KM = 6371;

const toRad = (deg: number) => (deg * Math.PI) / 180;

/** Great-circle distance in km between two points. */
export function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
}

/** Initial bearing in degrees (0–360, clockwise from north) from point 1 to point 2. */
export function bearingDeg(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const Δλ = toRad(lng2 - lng1);
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

export interface Compass {
  label: string;
  arrow: string;
}

const DIRECTIONS: Compass[] = [
  { label: "N", arrow: "↑" },
  { label: "NE", arrow: "↗" },
  { label: "E", arrow: "→" },
  { label: "SE", arrow: "↘" },
  { label: "S", arrow: "↓" },
  { label: "SW", arrow: "↙" },
  { label: "W", arrow: "←" },
  { label: "NW", arrow: "↖" },
];

/** 8-way compass direction for a bearing in degrees. */
export function compassFor(bearing: number): Compass {
  return DIRECTIONS[Math.round(bearing / 45) % 8];
}
