import type { DeckProfile } from "@deck60/catalog";

/** Why the 60 cards are split the way they are, against the average current deck. */
export function DeckAnatomy({ profile, avg, name }: { profile: DeckProfile; avg: { pokemon: number; trainer: number; energy: number; draw: number; search: number; gust: number }; name: string }) {
  const s = profile.split;
  const total = s.pokemon + s.trainer + s.energy || 60;
  const parts = [
    { k: "Pokémon", n: s.pokemon, a: avg.pokemon, c: "bg-ink" },
    { k: "Trainers", n: s.trainer, a: avg.trainer, c: "bg-bronze" },
    { k: "Energy", n: s.energy, a: avg.energy, c: "bg-owned-deep" },
  ];
  const jobs = [
    { k: "Draw", n: profile.jobs.draw, a: avg.draw, why: "Supporters that refill your hand." },
    { k: "Search", n: profile.jobs.search, a: avg.search, why: "Items that fetch the exact Pokémon you need." },
    { k: "Gust", n: profile.jobs.gust, a: avg.gust, why: "Pull up the opponent's Pokémon you want to knock out." },
    { k: "Switch", n: profile.jobs.switch, why: "Get a stuck Pokémon out of the Active Spot." },
    { k: "Recovery", n: profile.jobs.recovery, why: "Bring knocked-out Pokémon or Energy back." },
  ];
  const cmp = (n: number, a: number) => (n > a + 2 ? "more than most" : n < a - 2 ? "fewer than most" : "about average");
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div className="space-y-5">
        <div className="flex h-12 overflow-hidden rounded-[12px]" role="img" aria-label={parts.map((p) => `${p.n} ${p.k}`).join(", ")}>
          {parts.map((p) => (
            <div key={p.k} className={`${p.c} flex items-center justify-center text-[15px] font-extrabold text-shelf`} style={{ width: `${(p.n / total) * 100}%` }}>
              <span className="num">{p.n}</span>
            </div>
          ))}
        </div>
        <dl className="grid grid-cols-3 gap-4">
          {parts.map((p) => (
            <div key={p.k}>
              <dt className="flex items-center gap-2 text-[14px] font-bold">
                <span className={`h-2.5 w-2.5 rounded-full ${p.c}`} aria-hidden="true" />
                {p.k}
              </dt>
              <dd className="num mt-0.5 text-[14px] text-ink-muted">
                {p.n} · {cmp(p.n, p.a)}
              </dd>
            </div>
          ))}
        </dl>
        {profile.lines.length ? (
          <div className="space-y-2">
            <h3 className="text-[18px] font-extrabold">Evolution lines</h3>
            <ul className="space-y-1.5 text-[15px] text-ink-soft">
              {profile.lines.map((l) => (
                <li key={l.steps.map((x) => x.name).join(">")} className="num">
                  <b className="text-ink">{l.shape}</b> · {l.steps.map((x) => `${x.count} ${x.name}`).join(" → ")}
                </li>
              ))}
            </ul>
            <p className="text-[14px] text-ink-muted">
              A {profile.lines[0]!.shape} line means {profile.lines[0]!.steps.map((x, i) => `${x.count} ${i === 0 ? "Basics" : i === 1 ? "Stage 1s" : "Stage 2s"}`).join(", ")}.
              Fewer copies higher up is normal: not every Basic needs to evolve, and losing the top card is rarer than missing a Basic.
            </p>
          </div>
        ) : (
          <p className="text-[15px] text-ink-soft">{name} plays no evolution lines: every Pokémon is a Basic, so it sets up fast but gives up more prizes.</p>
        )}
      </div>
      <div>
        <h3 className="mb-3 text-[18px] font-extrabold">What the {s.trainer} Trainers do</h3>
        <ul className="divide-y divide-rule border-y border-rule">
          {jobs.map((j) => (
            <li key={j.k} className="grid grid-cols-[4.5rem_1fr_auto] items-baseline gap-3 py-2.5">
              <span className="font-bold">{j.k}</span>
              <span className="text-[14px] text-ink-soft">{j.why}</span>
              <span className="num text-right text-[15px] font-extrabold">
                {j.n}
                {j.a != null ? <span className="ml-1 text-[12px] font-semibold text-ink-muted">avg {j.a}</span> : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
