import { useMemo, useRef, useState } from "react";
import { CITIES, type City } from "../data/cities";
import { cityId } from "../lib/daily";

/** Lowercase, strip accents and everything but letters/digits. */
function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

interface Indexed {
  city: City;
  id: string;
  keys: string[];
}

const INDEX: Indexed[] = CITIES.map((city) => ({
  city,
  id: cityId(city),
  keys: [norm(city.name), ...(city.aliases ?? []).map(norm)],
}));

interface Props {
  guessedIds: Set<string>;
  disabled: boolean;
  onGuess: (city: City) => void;
}

export default function SearchBox({ guessedIds, disabled, onGuess }: Props) {
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = useMemo(() => {
    const q = norm(query);
    if (q.length < 1) return [];
    const starts: Indexed[] = [];
    const contains: Indexed[] = [];
    for (const entry of INDEX) {
      if (guessedIds.has(entry.id)) continue;
      if (entry.keys.some((k) => k.startsWith(q))) starts.push(entry);
      else if (q.length >= 2 && entry.keys.some((k) => k.includes(q)))
        contains.push(entry);
    }
    return [...starts, ...contains].slice(0, 8);
  }, [query, guessedIds]);

  const submit = (entry: Indexed) => {
    onGuess(entry.city);
    setQuery("");
    setOpen(false);
    setHighlight(0);
    inputRef.current?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!suggestions.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => (h + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => (h - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      submit(suggestions[Math.min(highlight, suggestions.length - 1)]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="relative">
      <input
        ref={inputRef}
        type="text"
        value={query}
        disabled={disabled}
        placeholder={disabled ? "Game over for today" : "Guess a city or town…"}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="go"
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setHighlight(0);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={onKeyDown}
        className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-base outline-none placeholder:text-slate-500 focus:border-cyan-500 disabled:opacity-50"
      />
      {open && suggestions.length > 0 && (
        <ul className="absolute z-[1000] mt-1 w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-xl">
          {suggestions.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  submit(s);
                }}
                onMouseEnter={() => setHighlight(i)}
                className={`flex w-full items-baseline justify-between gap-2 px-4 py-2.5 text-left text-sm ${
                  i === highlight ? "bg-slate-700/60" : ""
                }`}
              >
                <span className="font-medium">{s.city.name}</span>
                <span className="shrink-0 text-xs text-slate-400">
                  {s.city.state}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
