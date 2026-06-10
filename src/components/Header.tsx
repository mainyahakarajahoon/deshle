interface Props {
  onHowTo: () => void;
  onStats: () => void;
}

export default function Header({ onHowTo, onStats }: Props) {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-3 py-2.5">
        <button
          type="button"
          onClick={onHowTo}
          aria-label="How to play"
          className="rounded-lg px-2.5 py-1.5 text-lg hover:bg-slate-800"
        >
          ❓
        </button>
        <h1 className="text-xl font-extrabold tracking-wide">
          📍 Deshle
        </h1>
        <button
          type="button"
          onClick={onStats}
          aria-label="Statistics"
          className="rounded-lg px-2.5 py-1.5 text-lg hover:bg-slate-800"
        >
          📊
        </button>
      </div>
    </header>
  );
}
