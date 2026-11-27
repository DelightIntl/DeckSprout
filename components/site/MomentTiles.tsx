import Link from "next/link";
import { RealCard } from "./RealCard";

/**
 * The moments the guides lead to, drawn as little scenes made of real cards
 * rather than written as labels. Each tile links to the guide for that moment.
 */
export function MomentTiles() {
  return (
    <ul className="mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-3 px-4 sm:px-6 md:grid-cols-4">
      <Tile href="/guides/how-to-play-pokemon-cards-with-your-kid" label="Your first game" bg="var(--color-step-3-soft)">
        <div className="relative flex w-full items-center justify-center">
          <RealCard id="sv03.5-025" className="w-[38%] -rotate-[10deg]" />
          <span className="sticker relative z-10 -mx-3 h-9 w-9 rounded-full text-xs">VS</span>
          <RealCard id="sv03.5-001" className="w-[38%] rotate-[10deg]" />
        </div>
      </Tile>

      <Tile href="/guides/what-do-the-symbols-on-a-pokemon-card-mean" label="First evolution" bg="var(--color-step-4-soft)">
        <div className="flex w-full items-center justify-center gap-0.5">
          <RealCard id="sv03.5-004" className="w-[27%]" />
          <Arrow />
          <RealCard id="sv03.5-005" className="w-[27%]" />
          <Arrow />
          <RealCard id="sv03.5-006" className="w-[27%]" />
        </div>
      </Tile>

      <Tile href="/guides/teach-maths-with-pokemon-cards" label="Maths without worksheets" bg="var(--color-step-5-soft)">
        <div className="relative flex h-full w-full items-start justify-center gap-3 pt-1">
          <RealCard id="sv03.5-004" className="w-[38%] -rotate-[6deg]" />
          <div className="flex flex-col gap-1 pt-1">
            {[0, 1, 2].map((n) => (
              <span key={n} className="flex h-6 w-6 items-center justify-center rounded-full bg-danger text-[0.65rem] font-bold text-surface shadow-[var(--shadow-card)]">
                10
              </span>
            ))}
          </div>
          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-surface px-2.5 py-1 text-[0.8rem] font-bold whitespace-nowrap text-ink tnum shadow-[var(--shadow-card)]">
            70 − 30 = 40 HP
          </span>
        </div>
      </Tile>

      <Tile href="/guides/what-happens-at-a-pokemon-league" label="League night" bg="var(--color-step-6-soft)">
        <div className="relative flex w-full items-end justify-center">
          <DeckBox />
          <RealCard id="sv08-057" className="absolute bottom-[38%] left-1/2 w-[30%] -translate-x-[10%] rotate-[8deg]" />
          <Dice />
        </div>
      </Tile>
    </ul>
  );
}

function Tile({ href, label, bg, children }: { href: string; label: string; bg: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="group flex h-full flex-col overflow-hidden rounded-[22px] shadow-[var(--shadow-card)] ring-1 ring-ink/5 transition-transform duration-300 ease-[var(--ease-case)] hover:-translate-y-1"
        style={{ background: bg }}
      >
        <div className="flex h-36 items-center justify-center px-3 pt-4 sm:h-40">{children}</div>
        <span className="flex items-center justify-between gap-2 bg-surface/70 px-3.5 py-2.5 text-[0.9rem] leading-tight font-bold text-ink">
          {label}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
        </span>
      </Link>
    </li>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-ink-soft)" strokeWidth="3" aria-hidden="true" className="shrink-0">
      <path d="M5 12h12M13 6l6 6-6 6" />
    </svg>
  );
}

/** A deck box, drawn: the thing every League night starts with. */
function DeckBox() {
  return (
    <svg viewBox="0 0 120 96" className="relative z-10 w-[62%]" aria-hidden="true">
      <rect x="8" y="30" width="104" height="62" rx="10" fill="#ff6b57" />
      <rect x="8" y="30" width="104" height="18" rx="9" fill="#e5533f" />
      <rect x="8" y="40" width="104" height="8" fill="#e5533f" />
      <circle cx="60" cy="70" r="13" fill="#fffaf7" />
      <circle cx="60" cy="70" r="13" fill="none" stroke="#2b2d25" strokeWidth="4" />
      <path d="M47 70h26" stroke="#2b2d25" strokeWidth="4" />
      <circle cx="60" cy="70" r="4.5" fill="#fffaf7" stroke="#2b2d25" strokeWidth="3" />
    </svg>
  );
}

function Dice() {
  return (
    <svg viewBox="0 0 40 40" className="absolute right-[10%] bottom-1 z-20 w-[18%] rotate-[14deg]" aria-hidden="true">
      <rect x="3" y="3" width="34" height="34" rx="8" fill="#fffaf7" stroke="#2b2d25" strokeWidth="3" />
      <circle cx="13" cy="13" r="3.2" fill="#2b2d25" />
      <circle cx="20" cy="20" r="3.2" fill="#2b2d25" />
      <circle cx="27" cy="27" r="3.2" fill="#2b2d25" />
    </svg>
  );
}
