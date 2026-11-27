"use client";

import { track } from "@/lib/analytics";

/** An outbound link to an official Pokémon page, counted as `official_click`. */
export function OfficialLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track({ name: "official_click", props: { href, source: window.location.pathname } })}
    >
      {children}
    </a>
  );
}
