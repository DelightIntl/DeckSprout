"use client";

import { useState } from "react";
import type { Activity } from "@/lib/hubs";

/** Who's playing? Two taps narrow the family games to the ones that fit. */
const AGES = [
  { v: 3, l: "3–4" },
  { v: 5, l: "5–6" },
  { v: 7, l: "7–9" },
  { v: 10, l: "10+" },
];
const PLAYERS = [
  { v: 2, l: "2 players" },
  { v: 3, l: "3 players" },
  { v: 4, l: "4 players" },
];

/** Minimum age and player counts each game suits. Kept beside the picker so it's easy to tune. */
const FIT: Record<string, { minAge: number; players: number[] }> = {
  "Poké Catch": { minAge: 4, players: [2, 3, 4] },
  "Raid Battle": { minAge: 7, players: [4] },
  "Type Snap": { minAge: 3, players: [2, 3, 4] },
  "Evolution Memory": { minAge: 5, players: [2, 3, 4] },
  "HP Showdown": { minAge: 4, players: [2, 3, 4] },
  "Damage Dash": { minAge: 6, players: [2] },
};

export function GamePicker({ games, accent }: { games: Activity[]; accent: string }) {
  const [age, setAge] = useState<number | null>(null);
  const [players, setPlayers] = useState<number | null>(null);

  const fits = games.filter((g) => {
    const f = FIT[g.name];
    if (!f) return true;
    if (age !== null && f.minAge > age + 1) return false;
    if (players !== null && !f.players.includes(players)) return false;
    return true;
  });

  return (
    <section className="rounded-[28px] bg-surface p-5 shadow-[var(--shadow-card)] ring-1 ring-ink/5 sm:p-7">
      <h2 className="text-[1.6rem] leading-tight font-semibold text-ink sm:text-[1.9rem]">Find a game for your table</h2>
      <p className="mt-4 text-sm font-semibold text-ink-soft">Youngest player</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {AGES.map((a) => (
          <button key={a.v} type="button" aria-pressed={age === a.v} onClick={() => setAge(age === a.v ? null : a.v)} className="chip">
            {a.l}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm font-semibold text-ink-soft">How many?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {PLAYERS.map((p) => (
          <button key={p.v} type="button" aria-pressed={players === p.v} onClick={() => setPlayers(players === p.v ? null : p.v)} className="chip">
            {p.l}
          </button>
        ))}
      </div>
      <p className="mt-5 text-[0.95rem] font-semibold text-ink-soft" aria-live="polite">
        {fits.length} {fits.length === 1 ? "game fits" : "games fit"}
      </p>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {fits.map((g) => (
          <li key={g.name}>
            <a
              href={`#${g.name.toLowerCase().replace(/[^a-z]+/g, "-")}`}
              className="flex min-h-12 items-center justify-between gap-3 rounded-2xl px-4 py-3 font-semibold text-ink transition-[filter] hover:brightness-95"
              style={{ background: `color-mix(in oklab, ${accent} 22%, white)` }}
            >
              <span>
                {g.name}
                <span className="block text-[0.85rem] font-semibold text-ink-soft">
                  {g.time} · {g.need}
                </span>
              </span>
              <span aria-hidden="true">↓</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
