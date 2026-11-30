"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

export interface NavMenuItem {
  href: string;
  label: string;
  hint: string;
}

/**
 * One top-level nav item that opens DeckSprout's own menu, rather than a row of links for
 * every topic hub. Opens on hover with a pointer, on click or Enter from the keyboard; closes
 * on Escape, on a click outside, and whenever the route changes. The trigger stays a button,
 * so a keyboard user is never forced through the panel to reach the next nav item.
 */
export function NavMenu({ label, items }: { label: string; items: NavMenuItem[] }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  /** True while the panel is open only because the pointer is over the trigger. */
  const byHover = useRef(false);
  const pathname = usePathname();
  const active = items.some((i) => i.href === pathname);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  return (
    <div
      ref={wrap}
      className="relative"
      onMouseEnter={() => {
        byHover.current = true;
        setOpen(true);
      }}
      onMouseLeave={() => {
        if (byHover.current) setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-haspopup="true"
        // The pointer has usually opened the panel before the click lands. The first click
        // pins it open instead of closing what the user is reaching for; the next one closes.
        onClick={() => {
          if (byHover.current && open) {
            byHover.current = false;
            return;
          }
          byHover.current = false;
          setOpen((v) => !v);
        }}
        className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.95rem] font-semibold whitespace-nowrap transition-colors hover:bg-sticker hover:text-ink ${
          open || active ? "bg-sticker-soft text-ink" : "text-ink-soft"
        }`}
      >
        {label}
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open ? (
        <div
          id={id}
          className="ip-enter absolute top-[calc(100%+8px)] left-1/2 z-40 w-[320px] -translate-x-1/2 rounded-[22px] bg-surface p-2 shadow-[0_24px_60px_-18px_rgb(43_45_37_/_0.45)] ring-1 ring-ink/5"
        >
          <ul className="flex flex-col">
            {items.map((i) => (
              <li key={i.href}>
                <Link
                  href={i.href}
                  aria-current={pathname === i.href ? "page" : undefined}
                  className="flex flex-col gap-0.5 rounded-2xl px-3.5 py-2.5 transition-colors hover:bg-sticker-soft aria-[current=page]:bg-ground-deep"
                >
                  <span className="font-display text-[1.05rem] leading-tight font-semibold text-ink">{i.label}</span>
                  <span className="text-[0.85rem] leading-snug text-ink-muted">{i.hint}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
