import { CardSlip } from "./CardSlip";
import { CARDS } from "@/lib/cards";

/* Every card below is a real print, drawn from its own scan (lib/cards.ts).
   Which pile a card sits in follows its real market price against a $5 line. */

export function ScanRevealMock() {
  return (
    <div className="flex flex-col items-center gap-3 pt-2">
      <p className="font-kid text-2xl leading-none font-extrabold">That&rsquo;s a keeper!</p>
      <CardSlip card={CARDS["me06-105"]} state="vault" width="w-32" priority />
      <div className="flex flex-wrap justify-center gap-1.5">
        <span className="rounded-full bg-sunk px-2.5 py-1 text-[0.65rem] font-bold text-ink-soft">
          Illustration rare
        </span>
        <span className="rounded-full border border-vault px-2.5 py-1 text-[0.65rem] font-bold text-honey-deep">
          New for you
        </span>
      </div>
      <p className="text-center text-xs leading-snug font-semibold text-ink-soft">
        Keep this one at home — not in the school binder.
      </p>
      <div className="w-full rounded-xl bg-vault py-2.5 text-center font-kid text-base font-extrabold text-ink">
        Put it in the Vault
      </div>
    </div>
  );
}

export function TradeScaleMock() {
  return (
    <div className="flex flex-col gap-3 pt-3">
      <div className="flex justify-between text-[0.6rem] font-bold tracking-wide text-ink-soft uppercase">
        <span>Gives</span>
        <span>Gets</span>
      </div>

      <div className="relative h-32">
        <div className="absolute top-8 left-1/2 w-[200px] -translate-x-1/2 -rotate-6">
          <div className="h-1.5 rounded-full bg-ink" />
          <div className="absolute top-1.5 left-0 flex -translate-x-1/2 rotate-6 flex-col items-center">
            <span className="h-5 w-px bg-ink-muted" />
            <CardSlip card={CARDS["sv03.5-170"]} state="vault" width="w-11" />
          </div>
          <div className="absolute top-1.5 left-full flex -translate-x-1/2 rotate-6 flex-col items-center">
            <span className="h-5 w-px bg-ink-muted" />
            <div className="flex gap-0.5">
              <CardSlip card={CARDS["me06-037"]} width="w-7" />
              <CardSlip card={CARDS["me06-040"]} width="w-7" />
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute top-7 left-1/2 -ml-2 h-0 w-4 border-x-8 border-b-[70px] border-x-transparent"
          style={{ borderBottomColor: "var(--color-safe)" }}
        />
      </div>

      <div className="rounded-xl border border-coral bg-surface p-3">
        <p className="flex items-center gap-1.5 text-xs font-bold text-coral-ink">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16h0" />
          </svg>
          Big gap — ask a grown-up
        </p>
        <p className="mt-1.5 text-xs leading-snug text-ink-soft">
          That Squirtle is the $77 Illustration Rare. The Pawmi and Wattrel coming back are worth about 20&cent; together.
        </p>
      </div>
    </div>
  );
}

export function BudgetMock() {
  return (
    <div className="flex flex-col gap-4 pt-4">
      <p className="font-display text-lg leading-tight font-semibold">Packs vs singles</p>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-semibold text-ink-soft">Spent on packs</span>
          <span className="tnum text-base font-bold">$40</span>
        </div>
        <div className="h-3 rounded-full bg-coral" />
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-semibold text-ink-soft">What they pulled</span>
          <span className="tnum text-base font-bold">$11</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-sunk">
          <span className="block h-3 w-[27.5%] rounded-full bg-ink" />
        </div>
      </div>

      <div className="border-t border-rule pt-3">
        <p className="font-display text-base leading-snug font-semibold">
          The three cards he actually wants cost <span className="tnum">$1.68</span>.
        </p>
      </div>
    </div>
  );
}

export function VaultMock() {
  return (
    <div className="flex flex-col gap-3 pt-3">
      <div className="flex items-baseline justify-between">
        <p className="font-display text-lg leading-tight font-semibold">Home Vault</p>
        <span className="tnum text-xs font-semibold text-ink-muted">14 keepers</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <CardSlip card={CARDS["sv03.5-199"]} state="vault" width="w-full" priority />
        <CardSlip card={CARDS["sv03.5-170"]} state="vault" width="w-full" priority />
        <CardSlip card={CARDS["me06-105"]} state="vault" width="w-full" priority />
      </div>
      <div className="flex items-baseline justify-between pt-1">
        <p className="font-display text-lg leading-tight font-semibold">Safe to swap</p>
        <span className="tnum text-xs font-semibold text-ink-muted">86 cards</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <CardSlip card={CARDS["me06-033"]} width="w-full" />
        <CardSlip card={CARDS["sv08-052"]} width="w-full" />
        <CardSlip card={CARDS["sv09-033"]} width="w-full" quantity={4} />
      </div>
      <p className="text-xs leading-snug text-ink-soft">
        Even the Raikou ex is a swap: shiny, but about 50&cent;. Anything over your $5 line goes to the Vault on its own.
      </p>
    </div>
  );
}
