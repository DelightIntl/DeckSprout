"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  decodeOwned,
  planPurchases,
  planSearchParams,
  toShoppingList,
  type DeckEntry,
  type Owned,
  type PlanGoal,
  type PlanLine,
} from "@deck60/engine";
import { typeBand } from "@deck60/tokens";
import type { DeckPayload } from "@/lib/deck-payload";
import { track } from "@/lib/analytics";
import { loadCollection, saveCollection } from "@/lib/collection";
import { money, stickerPrice } from "@/lib/money";
import { BudgetRail } from "../BudgetRail";
import { ArrowLeft, ArrowRight, Cart, Check, Copy, Minus, Plus, Share } from "../Icons";
import { Slip } from "../Slip";
import { Sticker } from "../Sticker";
import { Tag } from "../Tag";

type Step = "own" | "plan";

const GROUPS: { id: "Pokemon" | "Trainer" | "Energy"; label: string }[] = [
  { id: "Pokemon", label: "Pokémon" },
  { id: "Trainer", label: "Trainers" },
  { id: "Energy", label: "Energy" },
];

const ROLE_LABEL: Record<DeckEntry["role"], string> = {
  attacker: "Main attacker",
  evolution: "Evolution",
  basic: "Basic of the line",
  engine: "Support Pokémon",
  draw: "Draw",
  search: "Search",
  gust: "Gust",
  switch: "Switch",
  recovery: "Recovery",
  stadium: "Stadium",
  tool: "Tool",
  energy: "Energy",
  tech: "Tech",
};

const band = (b: string) => (typeBand as Record<string, string>)[b] ?? typeBand.Colorless;

export function Planner({
  payload,
  initialOwn,
  initialBudget,
  initialGoal,
  initialStep,
}: {
  payload: DeckPayload;
  initialOwn: string | null;
  initialBudget: number | null;
  initialGoal: PlanGoal;
  initialStep: Step;
}) {
  const { deck, slips, prices, fullCost } = payload;
  const [owned, setOwned] = useState<Owned>(() => decodeOwned(deck, initialOwn));
  const [ready, setReady] = useState(initialOwn != null);
  const [step, setStep] = useState<Step>(initialStep);
  const [budget, setBudget] = useState(initialBudget ?? 50);
  const [goal, setGoal] = useState<PlanGoal>(initialGoal);
  const [copied, setCopied] = useState<"list" | "link" | null>(null);

  // Pre-fill from the remembered collection when the URL didn't carry one.
  useEffect(() => {
    if (initialOwn != null) return;
    const coll = loadCollection();
    const pre: Owned = {};
    for (const e of deck.entries) if (coll[e.name]) pre[e.name] = Math.min(coll[e.name]!, e.count);
    setOwned(pre);
    setReady(true);
    track("planner_started", { deck: deck.slug });
  }, [deck, initialOwn]);

  // Keep the URL shareable and the collection remembered.
  useEffect(() => {
    if (!ready) return;
    const p = planSearchParams(deck, { owned, budget, goal });
    if (step === "plan") p.set("step", "plan");
    window.history.replaceState(null, "", `/plan?${p.toString()}`);
    saveCollection(owned);
  }, [deck, owned, budget, goal, step, ready]);

  const plan = useMemo(
    () =>
      planPurchases({
        deck,
        owned,
        budget,
        goal,
        price: (e) => prices[e.name] ?? { unit: null, printLabel: null, legal: false },
      }),
    [deck, owned, budget, goal, prices],
  );

  const ownedCount = deck.entries.reduce((s, e) => s + Math.min(owned[e.name] ?? 0, e.count), 0);
  const deckSize = deck.entries.reduce((s, e) => s + e.count, 0);
  const missingCost = deck.entries.reduce((s, e) => s + (prices[e.name]?.unit ?? 0) * (e.count - Math.min(owned[e.name] ?? 0, e.count)), 0);
  const maxBudget = Math.max(25, Math.ceil(missingCost / 5) * 5);

  const set = (name: string, n: number, max: number) => {
    setOwned((o) => ({ ...o, [name]: Math.max(0, Math.min(max, n)) }));
  };

  const shareUrl = () => {
    const p = planSearchParams(deck, { owned, budget, goal });
    p.set("step", "plan");
    return `${window.location.origin}/plan?${p.toString()}`;
  };

  const copyList = async () => {
    await navigator.clipboard.writeText(toShoppingList(plan));
    setCopied("list");
    track("list_copied", { deck: deck.slug, spend: plan.spend, budget });
    setTimeout(() => setCopied(null), 2200);
  };

  const openCart = async () => {
    await navigator.clipboard.writeText(toShoppingList(plan)).catch(() => {});
    track("cart_opened", { deck: deck.slug, spend: plan.spend });
    window.open("https://www.tcgplayer.com/massentry", "_blank", "noopener");
  };

  const share = async () => {
    const url = shareUrl();
    track("plan_shared", { deck: deck.slug });
    if (navigator.share) {
      await navigator.share({ title: `${deck.name} for ${money(plan.spend)}`, url }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(url);
      setCopied("link");
      setTimeout(() => setCopied(null), 2200);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
      <div className="mb-6 flex items-center justify-between gap-3">
        <Link href="/plan" className="inline-flex min-h-11 items-center gap-1 text-[15px] font-semibold text-ink-soft no-underline hover:text-ink">
          <ArrowLeft width={18} height={18} /> Decks
        </Link>
        <ol className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.05em] wd-condensed" aria-label="Steps">
          <li className={step === "own" ? "text-ink" : "text-ink-muted"} aria-current={step === "own" ? "step" : undefined}>
            1 · What you own
          </li>
          <li aria-hidden="true" className="text-trim-dark">/</li>
          <li className={step === "plan" ? "text-ink" : "text-ink-muted"} aria-current={step === "plan" ? "step" : undefined}>
            2 · Budget and buys
          </li>
        </ol>
      </div>

      <header className="mb-6 space-y-2">
        <h1 className="text-[clamp(2.25rem,7vw,3.5rem)] font-extrabold">{deck.name}</h1>
        <p className="num text-ink-soft">
          You own <b className="text-ink">{ownedCount} of {deckSize}</b>. The full list costs about {money(fullCost, { cents: false })}; what
          you're missing, about {money(missingCost, { cents: false })}.
        </p>
        <div className="h-2.5 overflow-hidden rounded-full border border-trim bg-glass-deep" aria-hidden="true">
          <div className="h-full rounded-full bg-owned-deep transition-[width] duration-500 ease-case" style={{ width: `${(ownedCount / deckSize) * 100}%` }} />
        </div>
      </header>

      {step === "own" ? (
        <OwnStep deck={deck.entries} owned={owned} slips={slips} prices={prices} onSet={set} onBulk={setOwned} />
      ) : (
        <PlanStep
          plan={plan.lines}
          spend={plan.spend}
          budget={budget}
          goal={goal}
          onGoal={setGoal}
          slips={slips}
          ownedBefore={plan.ownedBefore}
          ownedAfter={plan.ownedAfter}
          deckSize={deckSize}
          playableAfter={plan.playableAfter}
          remainingCost={plan.remainingCost}
          unpriced={plan.unpriced}
        />
      )}

      <div className="sticky bottom-0 z-20 -mx-4 mt-8 border-t border-trim bg-glass/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6">
        {step === "own" ? (
          <button
            type="button"
            className="btn btn-primary w-full"
            onClick={() => {
              setStep("plan");
              track("plan_built", { deck: deck.slug, owned: ownedCount });
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Next: set a budget <ArrowRight />
          </button>
        ) : (
          <div className="space-y-2">
            <div onPointerUp={() => track("budget_changed", { budget })} onKeyUp={() => track("budget_changed", { budget })}>
              <BudgetRail id="plan-budget" compact value={Math.min(budget, maxBudget)} max={maxBudget} step={1} onChange={setBudget} label="Budget" />
            </div>
          <div className="grid grid-cols-[1fr_auto_auto] gap-2">
            <button type="button" className="btn btn-primary" onClick={copyList} disabled={!plan.lines.some((l) => l.withinBudget)}>
              {copied === "list" ? <Check /> : <Copy />} {copied === "list" ? "Copied" : "Copy shopping list"}
            </button>
            <button type="button" className="btn btn-quiet px-3" onClick={openCart} aria-label="Copy the list and open TCGplayer Mass Entry">
              <Cart />
              <span className="hidden sm:inline">TCGplayer</span>
            </button>
            <button type="button" className="btn btn-quiet px-3" onClick={share} aria-label="Share this plan">
              {copied === "link" ? <Check /> : <Share />}
              <span className="hidden sm:inline">{copied === "link" ? "Link copied" : "Share"}</span>
            </button>
          </div>
          </div>
        )}
        {step === "plan" ? (
          <button type="button" onClick={() => setStep("own")} className="mt-1 min-h-11 w-full text-[14px] font-semibold text-ink-soft underline">
            Edit what I own
          </button>
        ) : null}
      </div>
    </div>
  );
}

function OwnStep({
  deck,
  owned,
  slips,
  prices,
  onSet,
  onBulk,
}: {
  deck: DeckEntry[];
  owned: Owned;
  slips: DeckPayload["slips"];
  prices: DeckPayload["prices"];
  onSet: (name: string, n: number, max: number) => void;
  onBulk: (fn: (o: Owned) => Owned) => void;
}) {
  const allEnergy = () =>
    onBulk((o) => {
      const n = { ...o };
      for (const e of deck) if (slips[e.name]?.category === "Energy" && e.role === "energy") n[e.name] = e.count;
      return n;
    });
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn btn-quiet min-h-11 px-4 text-[15px]" onClick={allEnergy}>
          I have all the basic Energy
        </button>
        <button type="button" className="btn btn-quiet min-h-11 px-4 text-[15px]" onClick={() => onBulk(() => ({}))}>
          Start from zero
        </button>
      </div>
      {GROUPS.map((g) => {
        const rows = deck.filter((e) => (slips[e.name]?.category ?? "Trainer") === g.id);
        if (!rows.length) return null;
        const need = rows.reduce((s, e) => s + e.count, 0);
        const have = rows.reduce((s, e) => s + Math.min(owned[e.name] ?? 0, e.count), 0);
        return (
          <section key={g.id} aria-labelledby={`grp-${g.id}`}>
            <h2
              id={`grp-${g.id}`}
              className="sticky top-16 z-10 flex items-baseline justify-between border-b-2 border-ink bg-glass py-2 text-[22px] font-extrabold"
            >
              <span>{g.label}</span>
              <span className="num text-[14px] font-semibold text-ink-muted" style={{ letterSpacing: 0 }}>
                {have} of {need} owned
              </span>
            </h2>
            <ul>
              {rows.map((e) => {
                const n = Math.min(owned[e.name] ?? 0, e.count);
                const full = n >= e.count;
                const s = slips[e.name]!;
                return (
                  <li key={e.name} className={`flex min-h-[68px] items-center gap-3 border-b border-rule py-2 ${full ? "" : ""}`}>
                    <span aria-hidden="true" className="h-11 w-1.5 shrink-0 rounded-full" style={{ background: band(s.band) }} />
                    <button
                      type="button"
                      onClick={() => onSet(e.name, full ? 0 : e.count, e.count)}
                      className="flex min-h-11 min-w-0 flex-1 flex-col items-start text-left"
                      aria-label={`${e.name}: mark ${full ? "none" : `all ${e.count}`} owned`}
                    >
                      <span className={`truncate text-[17px] font-bold wd-semi ${s.legal ? "text-ink" : "text-ink-muted line-through"}`}>{e.name}</span>
                      <span className="num text-[13px] text-ink-muted">
                        {ROLE_LABEL[e.role]}
                        {e.inclusion != null ? ` · in ${Math.round(e.inclusion * 100)}% of lists` : ""}
                        {prices[e.name]?.unit != null ? ` · ${money(prices[e.name]!.unit)} each` : ""}
                      </span>
                    </button>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        aria-label={`One fewer ${e.name}`}
                        disabled={n === 0}
                        onClick={() => onSet(e.name, n - 1, e.count)}
                        className="flex h-11 w-11 items-center justify-center rounded-control border border-trim-dark bg-shelf disabled:opacity-40"
                      >
                        <Minus />
                      </button>
                      <span
                        className={`num flex h-11 w-14 items-center justify-center rounded-full text-[16px] font-extrabold wd-condensed transition-colors duration-200 ${
                          full ? "bg-owned text-ink" : n > 0 ? "bg-owned-soft text-ink" : "text-ink-muted"
                        }`}
                        aria-live="polite"
                      >
                        {n}/{e.count}
                      </span>
                      <button
                        type="button"
                        aria-label={`One more ${e.name}`}
                        disabled={full}
                        onClick={() => onSet(e.name, n + 1, e.count)}
                        className="flex h-11 w-11 items-center justify-center rounded-control border border-trim-dark bg-shelf disabled:opacity-40"
                      >
                        <Plus />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      <p className="text-[14px] text-ink-muted">
        Any legal print counts. Rarity and art don't change how a card plays, so an old or plain copy is as good as a shiny one.
      </p>
    </div>
  );
}

function PlanStep(props: {
  plan: PlanLine[];
  spend: number;
  budget: number;
  goal: PlanGoal;
  onGoal: (g: PlanGoal) => void;
  slips: DeckPayload["slips"];
  ownedBefore: number;
  ownedAfter: number;
  deckSize: number;
  playableAfter: boolean;
  remainingCost: number;
  unpriced: string[];
}) {
  const { plan, spend, budget, goal, slips } = props;
  const inBudget = plan.filter((l) => l.withinBudget);
  const over = plan.filter((l) => !l.withinBudget);

  // In-place rerank (FLIP) and "changed rows stay lit until seen".
  const rowRefs = useRef(new Map<string, HTMLLIElement>());
  const prevRects = useRef(new Map<string, DOMRect>());
  const prevWithin = useRef(new Map<string, boolean>());
  const [lit, setLit] = useState<Set<string>>(new Set());
  const keyOf = (l: PlanLine) => `${l.name}|${l.withinBudget ? "in" : "out"}`;

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = new Map<string, DOMRect>();
    rowRefs.current.forEach((el, k) => {
      const r = el.getBoundingClientRect();
      next.set(k, r);
      const before = prevRects.current.get(k);
      if (before && !reduce) {
        const dy = before.top - r.top;
        if (Math.abs(dy) > 1) {
          el.animate([{ transform: `translateY(${dy}px)` }, { transform: "translateY(0)" }], {
            duration: 420,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          });
        }
      }
    });
    prevRects.current = next;
  });

  useEffect(() => {
    const now = new Map<string, boolean>();
    for (const l of plan) if (!now.get(l.name)) now.set(l.name, l.withinBudget);
    const changed = new Set<string>();
    if (prevWithin.current.size) {
      now.forEach((w, name) => {
        const was = prevWithin.current.get(name);
        if (was !== undefined && was !== w) changed.add(name);
      });
    }
    prevWithin.current = now;
    if (changed.size) setLit((s) => new Set([...s, ...changed]));
  }, [plan]);

  const seen = useCallback((name: string) => {
    setLit((s) => {
      if (!s.has(name)) return s;
      const n = new Set(s);
      n.delete(name);
      return n;
    });
  }, []);

  const renderRow = (l: PlanLine) => {
    const s = slips[l.name]!;
    const isLit = lit.has(l.name);
    const data = [
      l.printLabel,
      l.qty > 1 ? `${money(l.unitPrice)} each` : null,
    ]
      .filter(Boolean)
      .join(" · ");
    return (
      <li
        key={keyOf(l)}
        ref={(el) => {
          if (el) rowRefs.current.set(keyOf(l), el);
          else rowRefs.current.delete(keyOf(l));
        }}
        onPointerEnter={() => seen(l.name)}
        onFocus={() => seen(l.name)}
        tabIndex={-1}
        className={`relative grid grid-cols-[auto_1fr_auto] items-start gap-3 border-b border-rule px-3 py-3 transition-colors duration-500 last:border-b-0 sm:gap-4 sm:px-4 ${
          isLit ? "bg-owned-soft" : ""
        }`}
      >
        <Slip slip={s} size="xs" state={l.withinBudget ? "neutral" : "over"} />
        <span className="flex min-w-0 flex-col gap-1">
          <span className="flex flex-wrap items-baseline gap-x-2">
            <span className="num text-[13px] font-bold text-ink-muted">{l.rank}</span>
            <span className={`text-[17px] font-bold wd-semi ${l.withinBudget ? "text-ink" : "text-ink-soft"}`}>{l.name}</span>
            <span className="num text-[15px] font-semibold text-ink-muted">×{l.qty}</span>
            {isLit ? <Tag tone="owned">{l.withinBudget ? "Now in budget" : "Moved out"}</Tag> : null}
          </span>
          <span className="text-[15px] leading-snug text-ink-soft">{l.reason}</span>
          {data ? <span className="num text-[12px] text-ink-muted">{data}</span> : null}
        </span>
        <span className="pt-1">
          <Sticker tone={l.withinBudget ? "buy" : "off"} size={50} tilt={l.rank % 2 ? -7 : 5} label={money(l.lineCost)}>
            <span className={l.withinBudget ? "" : "text-ink-soft"}>{stickerPrice(l.lineCost)}</span>
          </Sticker>
        </span>
      </li>
    );
  };

  return (
    <div className="space-y-6">
      <div className="case-frame space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="num text-[clamp(2.5rem,9vw,3.5rem)] font-extrabold leading-none wd-condensed">{money(spend)}</p>
            <p className="num mt-1 text-[15px] text-ink-soft">
              of {money(budget, { cents: false })} takes you from {props.ownedBefore} to <b className="text-ink">{props.ownedAfter} of {props.deckSize}</b>
            </p>
          </div>
          <Tag tone={props.playableAfter ? "owned" : "alert"}>{props.playableAfter ? "Playable after these buys" : "Not playable yet"}</Tag>
        </div>
        <fieldset className="flex flex-wrap gap-2">
          <legend className="mb-2 text-[15px] font-bold wd-semi">What matters most?</legend>
          {(
            [
              ["playable", "Playable soonest"],
              ["full", "Closest to the full list"],
            ] as const
          ).map(([g, label]) => (
            <label
              key={g}
              className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-control border px-4 text-[15px] font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ink ${
                goal === g ? "border-ink bg-ink text-shelf" : "border-trim-dark bg-shelf text-ink"
              }`}
            >
              <input type="radio" name="goal" value={g} checked={goal === g} onChange={() => props.onGoal(g)} className="sr-only" />
              {label}
            </label>
          ))}
        </fieldset>
        <p className="text-[14px] text-ink-muted">Drag the budget at the bottom of the screen and watch the case reorder.</p>
      </div>

      {plan.length === 0 ? (
        <div className="case-frame p-6">
          <p className="text-[20px] font-extrabold">Nothing to buy. You own the whole list.</p>
          <p className="mt-1 text-ink-soft">Write it on a decklist and you're ready for League.</p>
        </div>
      ) : (
        <div className="case-frame overflow-hidden">
          {/* Guide words: the span of ranks this shelf holds. */}
          <h2 className="num shelf-lip flex items-baseline justify-between gap-3 bg-glass-deep px-4 pt-3 text-[20px] font-extrabold">
            <span>In your budget</span>
            <span className="text-[13px] font-semibold text-ink-muted" style={{ letterSpacing: 0 }}>
              {inBudget.length ? `${inBudget[0]!.rank}–${inBudget[inBudget.length - 1]!.rank} of ${plan.length}` : `none of ${plan.length}`}
            </span>
          </h2>
          <ol aria-label="Cards to buy within your budget, in order">{inBudget.map(renderRow)}</ol>
          <div className="flex items-center gap-3 bg-glass px-4 py-3">
            <span className="h-[3px] flex-1 rounded-full bg-sticker" />
            <Tag tone="alert">{over.length ? `Your ${money(budget, { cents: false })} ends here` : "Everything fits"}</Tag>
            <span className="h-[3px] flex-1 rounded-full bg-sticker" />
          </div>
          {over.length ? (
            <>
              <h2 className="num shelf-lip flex items-baseline justify-between gap-3 bg-glass-deep px-4 pt-3 text-[20px] font-extrabold text-ink-soft">
                <span>Behind the glass</span>
                <span className="text-[13px] font-semibold text-ink-muted" style={{ letterSpacing: 0 }}>
                  {over[0]!.rank}–{over[over.length - 1]!.rank} of {plan.length}
                </span>
              </h2>
              <ol aria-label="Next buys, over your budget" className="bg-glass-deep/60">
                {over.map(renderRow)}
              </ol>
            </>
          ) : null}
        </div>
      )}

      {props.remainingCost > 0 ? (
        <p className="num text-[15px] text-ink-soft">
          The rest of the list costs about <b className="text-ink">{money(props.remainingCost)}</b> more.
        </p>
      ) : null}
      {props.unpriced.length ? (
        <p className="text-[14px] text-ink-muted">No current price for: {props.unpriced.join(", ")}. They're left out of the totals.</p>
      ) : null}
      <p className="text-[13px] text-ink-muted">
        Prices are TCGplayer market prices for the cheapest legal print, refreshed daily. Cards the deck can't work without come first, then
        upgrades by value for money. <Link href="/about" className="underline">How the ranking works</Link>.
      </p>
    </div>
  );
}
