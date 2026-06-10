import Modal from "./Modal";
import { LEGEND } from "../lib/colors";

export default function HowToModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="How to play" onClose={onClose}>
      <div className="flex flex-col gap-3 text-sm text-slate-300">
        <p>
          Every day there's one <strong>mystery Indian city or town</strong> —
          the same for everyone. Guess it in as few tries as you can.
        </p>
        <p>
          Each guess drops a dot on the map. Its colour tells you how close you
          are, and the list below shows the exact distance and the compass
          direction from your guess <em>toward</em> the mystery city.
        </p>
        <div className="flex flex-col gap-1 rounded-xl bg-slate-800/60 p-3">
          {[...LEGEND].reverse().map((h) => (
            <div key={h.label} className="flex items-center gap-2">
              <span
                className="inline-block h-3 w-3 rounded-full"
                style={{ backgroundColor: h.color }}
              />
              <span>{h.label}</span>
            </div>
          ))}
        </div>
        <p>
          Guesses are unlimited. The pool mixes metros with obscure district
          towns, so some days are easy and some are brutal — that's the fun.
        </p>
        <p>
          A new city drops every midnight IST. Use{" "}
          <strong>Practice</strong> mode to play unlimited random rounds
          without affecting your streak.
        </p>
      </div>
    </Modal>
  );
}
