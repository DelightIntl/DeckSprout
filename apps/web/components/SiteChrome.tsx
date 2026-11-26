import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Menu } from "./Icons";

const NAV = [
  { href: "/plan", label: "Planner" },
  { href: "/decks", label: "Decks" },
  { href: "/cards", label: "Card checker" },
  { href: "/rotation", label: "Rotation" },
  { href: "/guides", label: "Guides" },
  { href: "/learn", label: "Learn" },
];

function Wordmark() {
  return (
    <Link href="/" className="group inline-flex min-h-11 items-center gap-2 text-ink no-underline" aria-label={`${siteConfig.name} home`}>
      <span aria-hidden="true" className="relative inline-block h-6 w-6 rounded-full bg-sticker shadow-sticker" style={{ transform: "rotate(-8deg)" }}>
        <span className="absolute inset-[7px] rounded-full border-2 border-ink/80" />
      </span>
      <span className="text-[22px] font-extrabold tracking-[-0.02em] wd-condensed">{siteConfig.name}</span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-trim bg-glass/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Wordmark />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="inline-flex min-h-11 items-center rounded-control px-3 text-[15px] font-semibold text-ink-soft no-underline hover:bg-glass-deep hover:text-ink wd-semi"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <Link href="/plan" className="btn btn-primary min-h-11 px-4 text-[15px]">
            Plan a deck
          </Link>
          <details className="group relative">
            <summary
              aria-label="Menu"
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-control border border-trim-dark bg-shelf [&::-webkit-details-marker]:hidden"
            >
              <Menu />
            </summary>
            <nav
              aria-label="Main"
              className="absolute right-0 top-[52px] w-56 rounded-case border border-trim bg-shelf p-2 shadow-lifted"
            >
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="flex min-h-11 items-center rounded-control px-3 font-semibold text-ink no-underline hover:bg-glass"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-trim bg-glass-deep">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-3">
          <Wordmark />
          <p className="max-w-sm text-[15px] text-ink-soft">{siteConfig.description}</p>
          <p className="text-[13px] text-ink-muted">{siteConfig.disclaimer}</p>
        </div>
        <nav aria-label="Tools" className="flex flex-col gap-1 text-[15px]">
          <span className="mb-1 font-bold text-ink">Tools</span>
          <Link href="/plan" className="text-ink-soft hover:text-ink">Deck planner</Link>
          <Link href="/cards" className="text-ink-soft hover:text-ink">Card legality checker</Link>
          <Link href="/rotation" className="text-ink-soft hover:text-ink">Rotation checker</Link>
          <Link href="/decks" className="text-ink-soft hover:text-ink">Budget deck lists</Link>
        </nav>
        <nav aria-label="Learn" className="flex flex-col gap-1 text-[15px]">
          <span className="mb-1 font-bold text-ink">Learn</span>
          <Link href="/guides" className="text-ink-soft hover:text-ink">Guides</Link>
          <Link href="/learn" className="text-ink-soft hover:text-ink">Video playlists</Link>
          <Link href="/about" className="text-ink-soft hover:text-ink">How the rankings work</Link>
        </nav>
      </div>
      <div className="border-t border-trim">
        <p className="mx-auto max-w-6xl px-4 py-4 text-[13px] text-ink-muted sm:px-6">
          Card data and card images from TCGdex; card art and names © The Pokémon Company, shown for reference. Prices are TCGplayer market prices and change daily. Deck lists are built from top finishes at
          online tournaments on the Limitless platform.
        </p>
      </div>
    </footer>
  );
}
