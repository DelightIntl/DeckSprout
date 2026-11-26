"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { Search } from "./Icons";
import { Tag } from "./Tag";

interface Hit {
  name: string;
  slug: string;
  legal: boolean;
  rotatingAt: string | null;
  category: string;
}

/** Card name search with legality right in the suggestions. Enter opens the card page. */
export function CardSearch({ label = "Is my card still legal?", autoFocus = false }: { label?: string; autoFocus?: boolean }) {
  const id = useId();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [active, setActive] = useState(-1);
  const [status, setStatus] = useState<"idle" | "loading" | "empty" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    clearTimeout(timer.current);
    if (q.trim().length < 2) {
      setHits([]);
      setStatus("idle");
      return;
    }
    setStatus("loading");
    timer.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/cards?q=${encodeURIComponent(q.trim())}`);
        if (!res.ok) throw new Error(String(res.status));
        const data = (await res.json()) as { results: Hit[] };
        setHits(data.results);
        setActive(-1);
        setStatus(data.results.length ? "idle" : "empty");
      } catch {
        setStatus("error");
      }
    }, 160);
    return () => clearTimeout(timer.current);
  }, [q]);

  const go = (h: Hit) => {
    track("legality_checked", { card: h.name, legal: h.legal });
    router.push(`/cards/${h.slug}`);
  };

  return (
    <div className="relative">
      <label htmlFor={id} className="mb-2 block text-[15px] font-bold text-ink wd-semi">
        {label}
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
        <input
          id={id}
          type="search"
          autoComplete="off"
          autoFocus={autoFocus}
          placeholder="Type a card name"
          value={q}
          role="combobox"
          aria-expanded={hits.length > 0}
          aria-controls={`${id}-list`}
          aria-activedescendant={active >= 0 ? `${id}-opt-${active}` : undefined}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(hits.length - 1, a + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(0, a - 1));
            } else if (e.key === "Enter" && hits.length) {
              e.preventDefault();
              go(hits[Math.max(0, active)]!);
            } else if (e.key === "Escape") setHits([]);
          }}
          className="field pl-11 text-[17px]"
        />
      </div>
      <p aria-live="polite" className="sr-only">
        {status === "empty" ? "No cards found" : hits.length ? `${hits.length} cards found` : ""}
      </p>
      {status === "empty" ? <p className="mt-2 text-[14px] text-ink-muted">No card by that name. Check the spelling, or try part of the name.</p> : null}
      {status === "error" ? <p className="mt-2 text-[14px] text-danger">Search isn't responding. Try again in a moment.</p> : null}
      {hits.length ? (
        <ul
          id={`${id}-list`}
          role="listbox"
          className="absolute z-20 mt-2 w-full overflow-hidden rounded-case border border-trim bg-shelf shadow-lifted"
        >
          {hits.map((h, i) => (
            <li
              key={h.slug}
              id={`${id}-opt-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => {
                e.preventDefault();
                go(h);
              }}
              className={`flex min-h-12 cursor-pointer items-center justify-between gap-3 px-4 ${i === active ? "bg-glass" : "hover:bg-glass"}`}
            >
              <span className={`font-semibold ${h.legal ? "text-ink" : "text-ink-muted"}`}>{h.name}</span>
              <Tag tone={!h.legal ? "ink" : h.rotatingAt ? "alert" : "plain"}>{!h.legal ? "Not legal" : h.rotatingAt ? "Rotating soon" : "Legal"}</Tag>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
