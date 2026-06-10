export interface DailyProgress {
  date: string;
  guessIds: string[];
  solved: boolean;
  gaveUp: boolean;
}

export interface Stats {
  played: number;
  won: number;
  currentStreak: number;
  maxStreak: number;
  lastWinDate: string | null;
  /** guess-count distribution: keys "1".."7" and "8+" */
  dist: Record<string, number>;
}

const PROGRESS_KEY = "deshle:daily:v1";
const STATS_KEY = "deshle:stats:v1";

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full / privacy mode — game still works, just won't persist
  }
}

export function loadProgress(today: string): DailyProgress {
  const saved = read<DailyProgress>(PROGRESS_KEY);
  if (saved && saved.date === today && Array.isArray(saved.guessIds)) {
    return saved;
  }
  return { date: today, guessIds: [], solved: false, gaveUp: false };
}

export function saveProgress(p: DailyProgress) {
  write(PROGRESS_KEY, p);
}

export function loadStats(): Stats {
  return (
    read<Stats>(STATS_KEY) ?? {
      played: 0,
      won: 0,
      currentStreak: 0,
      maxStreak: 0,
      lastWinDate: null,
      dist: {},
    }
  );
}

function prevDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d) - 86400000).toISOString().slice(0, 10);
}

/** Record a finished daily game (win or give-up). Call exactly once per day. */
export function recordResult(win: boolean, guessCount: number, dateStr: string): Stats {
  const s = loadStats();
  s.played += 1;
  if (win) {
    s.won += 1;
    const bucket = guessCount >= 8 ? "8+" : String(guessCount);
    s.dist[bucket] = (s.dist[bucket] ?? 0) + 1;
    s.currentStreak = s.lastWinDate === prevDate(dateStr) ? s.currentStreak + 1 : 1;
    s.maxStreak = Math.max(s.maxStreak, s.currentStreak);
    s.lastWinDate = dateStr;
  } else {
    s.currentStreak = 0;
  }
  write(STATS_KEY, s);
  return s;
}
