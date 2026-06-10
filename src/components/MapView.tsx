import { useEffect, useMemo } from "react";
import { MapContainer, GeoJSON, CircleMarker, Tooltip, useMap } from "react-leaflet";
import { latLngBounds, type LatLngBoundsExpression } from "leaflet";
import type { FeatureCollection } from "geojson";
import indiaStatesRaw from "../data/india-states.json?raw";
import type { City } from "../data/cities";
import type { ResolvedGuess } from "../hooks/useGame";
import { HEAT_CORRECT } from "../lib/colors";

const INDIA_STATES = JSON.parse(indiaStatesRaw) as FeatureCollection;
const INDIA_BOUNDS: LatLngBoundsExpression = [
  [6.2, 67.5],
  [37.5, 97.8],
];

function FitToGuesses({
  points,
}: {
  points: [number, number][];
}) {
  const map = useMap();
  const key = points.map((p) => p.join(",")).join(";");
  useEffect(() => {
    if (points.length === 0) {
      map.fitBounds(INDIA_BOUNDS);
    } else {
      map.fitBounds(latLngBounds(points).pad(0.35), { maxZoom: 7 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, map]);
  return null;
}

interface Props {
  guesses: ResolvedGuess[];
  /** Set once the game is over — drops the green target marker. */
  revealed: City | null;
}

export default function MapView({ guesses, revealed }: Props) {
  const points = useMemo(() => {
    const pts: [number, number][] = guesses.map((g) => [g.city.lat, g.city.lng]);
    if (revealed) pts.push([revealed.lat, revealed.lng]);
    return pts;
  }, [guesses, revealed]);

  return (
    <MapContainer
      bounds={INDIA_BOUNDS}
      minZoom={4}
      maxZoom={10}
      maxBounds={[
        [0, 55],
        [42, 110],
      ]}
      maxBoundsViscosity={0.8}
      attributionControl={false}
      className="h-full w-full"
    >
      <GeoJSON
        data={INDIA_STATES}
        style={{
          color: "#475569",
          weight: 0.8,
          fillColor: "#1e293b",
          fillOpacity: 1,
        }}
      />
      <FitToGuesses points={points} />
      {guesses.map((g) => (
        <CircleMarker
          key={g.id}
          center={[g.city.lat, g.city.lng]}
          radius={g.correct ? 9 : 7}
          pathOptions={{
            color: "#0f172a",
            weight: 1.5,
            fillColor: g.heat.color,
            fillOpacity: 0.95,
          }}
        >
          <Tooltip direction="top" offset={[0, -6]} className="deshle-tooltip">
            {g.city.name}
            {g.correct ? " 🎉" : ` — ${Math.round(g.km).toLocaleString("en-IN")} km`}
          </Tooltip>
        </CircleMarker>
      ))}
      {revealed && !guesses.some((g) => g.correct) && (
        <CircleMarker
          center={[revealed.lat, revealed.lng]}
          radius={9}
          pathOptions={{
            color: "#f8fafc",
            weight: 2,
            fillColor: HEAT_CORRECT.color,
            fillOpacity: 1,
          }}
        >
          <Tooltip
            permanent
            direction="top"
            offset={[0, -6]}
            className="deshle-tooltip"
          >
            {revealed.name}
          </Tooltip>
        </CircleMarker>
      )}
    </MapContainer>
  );
}
