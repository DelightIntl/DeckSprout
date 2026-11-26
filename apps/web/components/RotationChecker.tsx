"use client";

import Link from "next/link";
import { useState } from "react";
import { track } from "@/lib/analytics";

interface Row {
  raw: string;
  count: number;
  name: string;
  status: "legal" | "rotating" | "rotated" | "unknown";
  slug: string | null;
  via: string | null;
  image: string | null;
}

const LABEL: Record<Row["status"], string> = {
  legal: "Legal",
  rotating: "Rotating soon",
  rotated: "Not legal",
  unknown: "Not found",
};

const TONE: Record<Row["status"], string> = {
  legal: "bg-owned-soft text-ink",
  rotating: "bg-sticker-soft text-ink",
  rotated: "bg-ink text-shelf",
  unknown: "bg-glass-deep text-ink-soft",
};

const SAMPLE = "4 Rare Candy\n3 Boss's Orders\n2 Charizard ex\n4 Nest Ball\n2 Iono\n4 Ultra Ball\n1 Night Stretcher";

export function RotationChecker() {
  const [text, setText] = useState("");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const check = async (t = text) => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/check", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: t }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setRows(data.rows);
      track("rotation_checked", { lines: data.rows.length, rotated: data.rows.filter((r: Row) => r.status === "rotated").length });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const counts = rows?.reduce<Record<string, number>>((acc, r) => ({ ...acc, [r.status]: (acc[r.status] ?? 0) + r.count }), {});
  const order: Row["status"][] = ["rotated", "rotating", "unknown", "legal"];
  const sorted = rows ? [...rows].sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status)) : null;

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="space-y-3">
        <label htmlFor="list" className="block text-[15px] font-bold wd-semi">
          Type card names, one per line, or paste a Pokémon TCG Live export
        </label>
        <textarea
          id="list"
          rows={10}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={"4 Ultra Ball\n2 Boss's Orders\nRare Candy"}
          className="field min-h-[260px] py-3 font-[inherit] text-[16px] leading-relaxed"
        />
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => check()} disabled={busy || !text.trim()} className="btn btn-primary">
            {busy ? "Checking…" : "Check my cards"}
          </button>
          <button
            type="button"
            onClick={() => {
              setText(SAMPLE);
              void check(SAMPLE);
            }}
            className="min-h-11 text-[15px] font-semibold text-ink-soft underline decoration-trim-dark underline-offset-4 hover:text-ink"
          >
            Try an example
          </button>
        </div>
        {error ? (
          <p role="alert" className="text-[15px] text-danger">
            {error}
          </p>
        ) : null}
        <p className="text-[13px] text-ink-muted">Nothing you type is stored.</p>
      </div>
      <div aria-live="polite" className="min-w-0">
        {sorted ? (
          <div className="space-y-4">
            <dl className="num grid grid-cols-3 gap-3">
              {[
                ["Legal", (counts?.legal ?? 0) + (counts?.rotating ?? 0), "bg-owned-soft"],
                ["Not legal", counts?.rotated ?? 0, "bg-ink text-shelf"],
                ["Not found", counts?.unknown ?? 0, "bg-glass-deep"],
              ].map(([k, n, c]) => (
                <div key={k as string} className={`rounded-[14px] px-4 py-3 ${c}`}>
                  <dt className="text-[13px] font-semibold opacity-80">{k}</dt>
                  <dd className="text-[30px] font-extrabold leading-none wd-condensed">{n}</dd>
                </div>
              ))}
            </dl>
            <ul className="divide-y divide-rule rounded-[14px] bg-shelf ring-1 ring-trim/70">
              {sorted.map((r, i) => (
                <li key={`${r.raw}-${i}`} className="flex min-h-[68px] items-center gap-3 px-3 py-2">
                  <span className="relative h-[56px] w-[40px] shrink-0 overflow-hidden rounded-[3px] bg-glass-deep">
                    {r.image ? (
                      <img src={`${r.image}/low.webp`} alt="" width={40} height={56} loading="lazy" className={`h-full w-full object-cover ${r.status === "rotated" ? "grayscale" : ""}`} />
                    ) : null}
                  </span>
                  <span className="num min-w-0 flex-1">
                    <span className="block truncate font-semibold">
                      {r.count} {r.slug ? <Link href={`/cards/${r.slug}`} className="text-ink hover:underline">{r.name}</Link> : r.name}
                    </span>
                    <span className="block text-[13px] text-ink-muted">
                      {r.status === "legal" && r.via === "reprint"
                        ? "Older print, legal through a current reprint"
                        : r.status === "rotated"
                          ? "Fine for casual games, not for League or events"
                          : r.status === "unknown"
                            ? "Check the spelling"
                            : r.status === "rotating"
                              ? "Legal until the next rotation"
                              : "Legal by regulation mark"}
                    </span>
                  </span>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[13px] font-bold wd-semi ${TONE[r.status]}`}>{LABEL[r.status]}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex h-full min-h-[220px] flex-col justify-center rounded-[14px] bg-glass-deep p-6 text-ink-soft">
            <p className="text-[17px] font-bold text-ink">Results show up here, card by card.</p>
            <p className="mt-1">Not legal cards come first, so you see what to replace before what's fine.</p>
          </div>
        )}
      </div>
    </div>
  );
}
