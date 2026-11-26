"use client";

import Link from "next/link";
import { useState } from "react";
import { track } from "@/lib/analytics";
import { Tag } from "./Tag";

interface Row {
  raw: string;
  count: number;
  name: string;
  status: "legal" | "rotating" | "rotated" | "unknown";
  slug: string | null;
}

const LABEL: Record<Row["status"], string> = {
  legal: "Legal",
  rotating: "Rotating soon",
  rotated: "Not legal",
  unknown: "Not found",
};

const TONE: Record<Row["status"], "plain" | "alert" | "ink"> = {
  legal: "plain",
  rotating: "alert",
  rotated: "ink",
  unknown: "alert",
};

export function RotationChecker() {
  const [text, setText] = useState("");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const check = async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/check", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text }) });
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

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <label htmlFor="list" className="block text-[15px] font-bold wd-semi">
          Paste your list or type card names, one per line
        </label>
        <textarea
          id="list"
          rows={12}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={"4 Ultra Ball\n2 Boss's Orders\nRare Candy\n…or a Pokémon TCG Live export"}
          className="field min-h-[280px] py-3 font-[inherit] text-[16px] leading-relaxed"
        />
        <button type="button" onClick={check} disabled={busy || !text.trim()} className="btn btn-primary w-full sm:w-auto">
          {busy ? "Checking…" : "Check legality"}
        </button>
        {error ? (
          <p role="alert" className="text-[15px] text-danger">
            {error}
          </p>
        ) : null}
      </div>
      <div aria-live="polite">
        {rows ? (
          <div className="case-frame p-4">
            <p className="num mb-3 text-[15px] text-ink-soft">
              <b className="text-ink">{counts?.legal ?? 0}</b> legal · <b className="text-ink">{counts?.rotated ?? 0}</b> not legal
              {counts?.rotating ? ` · ${counts.rotating} rotating soon` : ""}
              {counts?.unknown ? ` · ${counts.unknown} not found` : ""}
            </p>
            <ul className="divide-y divide-rule rounded-control border border-trim bg-shelf">
              {rows.map((r, i) => (
                <li key={`${r.raw}-${i}`} className={`flex min-h-12 items-center justify-between gap-3 px-3 py-2 ${r.status === "rotated" ? "text-ink-muted" : ""}`}>
                  <span className="num min-w-0 truncate">
                    {r.count} {r.slug ? <Link href={`/cards/${r.slug}`} className="text-inherit hover:underline">{r.name}</Link> : r.name}
                  </span>
                  <Tag tone={TONE[r.status]} className="shrink-0">{LABEL[r.status]}</Tag>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex h-full min-h-[200px] items-center rounded-case border border-dashed border-trim-dark p-6 text-ink-soft">
            Results appear here, line by line. Nothing you paste is stored.
          </div>
        )}
      </div>
    </div>
  );
}
