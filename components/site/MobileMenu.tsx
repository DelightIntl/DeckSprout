"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Either a link, or a heading that groups the links under it. */
export type MenuItem = { href: string; label: string } | { section: string };

/** Phones and small tablets: a menu button that opens the site links as a tidy sheet. */
export function MobileMenu({ items }: { items: MenuItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink ring-1 ring-rule transition-colors hover:bg-sticker hover:ring-sticker"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 top-16 z-30 bg-[rgb(31_32_26_/_0.35)]"
            onClick={() => setOpen(false)}
          />
          <nav
            id="mobile-menu"
            aria-label="Main"
            className="ip-enter absolute inset-x-3 top-[calc(100%+6px)] z-40 rounded-[24px] bg-surface p-2 shadow-[0_20px_50px_-15px_rgb(0_0_0_/_0.4)] ring-1 ring-ink/5"
          >
            <ul className="flex flex-col">
              {items.map((it) =>
                "section" in it ? (
                  <li key={`s-${it.section}`} className="px-4 pt-4 pb-1 text-xs font-bold tracking-[0.1em] text-ink-muted uppercase">
                    {it.section}
                  </li>
                ) : (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      aria-current={pathname === it.href ? "page" : undefined}
                      className="flex min-h-12 items-center rounded-2xl px-4 font-display text-[1.08rem] font-semibold text-ink transition-colors hover:bg-sticker aria-[current=page]:bg-ground-deep"
                    >
                      {it.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </>
      ) : null}
    </div>
  );
}
