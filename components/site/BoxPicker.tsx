"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";

/**
 * Two taps to the right first box. Ages and readiness follow The Pokémon
 * Company's own play levels (tcg.pokemon.com/en-us/product-guide/).
 */
const AGES = [
  { v: "young", l: "Under 7" },
  { v: "mid", l: "7 to 10" },
  { v: "older", l: "11 or older" },
] as const;

const WHERE = [
  { v: "new", l: "Nobody plays yet" },
  { v: "home", l: "We play at home" },
  { v: "shop", l: "Wants to play at a shop" },
] as const;

const PICKS = {
  mfb: {
    name: "My First Battle",
    why: "Two tiny 17-card decks and simpler rules, made for ages 6 and up. A whole game fits in a short sitting.",
    image: "/products/my-first-battle-pikachu-bulbasaur.webp",
    href: "https://tcg.pokemon.com/en-us/my-first-battle/",
  },
  academy: {
    name: "Battle Academy",
    why: "The official 'Start Here' box: three ready decks, a game board and tutorial guides that walk you through your first games together.",
    image: "/products/battle-academy.webp",
    href: "https://tcg.pokemon.com/en-us/battleacademy/",
  },
  deck: {
    name: "A Mega Battle Deck",
    why: "One ready 60-card deck built around a big Pokémon. The next step once a full game feels easy.",
    image: "/products/mega-battle-deck.webp",
    href: "https://tcg.pokemon.com/en-us/product-guide/",
  },
  league: {
    name: "A League Battle Deck",
    why: "A strong, ready-to-play deck for League nights at a card shop.",
    image: "/products/league-battle-deck.webp",
    href: "https://tcg.pokemon.com/en-us/product-guide/",
  },
} as const;

function pick(age: string, where: string): keyof typeof PICKS {
  if (where === "shop") return "league";
  if (where === "home") return "deck";
  return age === "young" ? "mfb" : "academy";
}

export function BoxPicker() {
  const [age, setAge] = useState("");
  const [where, setWhere] = useState("");
  const result = age && where ? PICKS[pick(age, where)] : null;

  return (
    <div className="not-prose my-8 overflow-hidden rounded-[28px] bg-step-2-soft p-5 shadow-[var(--shadow-card)] sm:p-7">
      <p className="text-[1.5rem] leading-tight font-semibold text-ink wd-condensed">Find your box in two taps</p>

      <p className="mt-4 text-sm font-semibold text-ink-soft">1. How old is your child?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {AGES.map((a) => (
          <button key={a.v} type="button" aria-pressed={age === a.v} onClick={() => setAge(a.v)} className="chip">
            {a.l}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm font-semibold text-ink-soft">2. Where are you with the game?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {WHERE.map((w) => (
          <button
            key={w.v}
            type="button"
            aria-pressed={where === w.v}
            onClick={() => setWhere(w.v)}
            className="chip"
          >
            {w.l}
          </button>
        ))}
      </div>

      {result ? (
        <div key={result.name} className="step-in mt-6 grid items-center gap-4 rounded-[22px] bg-surface p-4 sm:grid-cols-[150px_1fr] sm:p-5">
          {/* eslint-disable-next-line @next/next/no-img-element -- official packshot */}
          <img src={result.image} alt={`${result.name} box`} width={300} height={300} className="mx-auto h-36 w-auto object-contain drop-shadow-[0_10px_14px_rgb(43_45_37_/_0.22)]" />
          <div>
            <p className="text-sm font-semibold text-sticker-deep">Start with</p>
            <p className="text-[1.45rem] leading-tight font-semibold text-ink wd-condensed">{result.name}</p>
            <p className="mt-1.5 leading-relaxed text-ink-soft">{result.why}</p>
            <a
              href={result.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track({ name: "official_click", props: { href: result.href, source: "box-picker" } })}
              className="btn btn-primary mt-3 min-h-11 px-4 text-[0.92rem]"
            >
              See it on pokemon.com
            </a>
          </div>
        </div>
      ) : (
        <p className="mt-5 text-[0.95rem] text-ink-muted">Pick one of each and we&rsquo;ll show you the box.</p>
      )}
    </div>
  );
}
