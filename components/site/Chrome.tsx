import Link from "next/link";
import { site } from "@/lib/site";
import { CLUSTERS, PATH } from "@/lib/guides";
import { HUBS } from "@/lib/hubs";
import { GetAppButton } from "./AppCta";
import { MobileMenu } from "./MobileMenu";

export function Sprout({ size = 34 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="sticker shrink-0 rounded-[11px]"
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none" stroke="#2b2d25" strokeWidth="2.4" strokeLinecap="round">
        <path d="M12 21V11M12 11c0-3.2 2.2-5.5 5.5-5.5 0 3.2-2.2 5.5-5.5 5.5ZM12 11c0-3.2-2.2-5.5-5.5-5.5 0 3.2 2.2 5.5 5.5 5.5Z" />
      </svg>
    </span>
  );
}

const NAV = [
  { href: "/guides", label: "The path", wide: false },
  { href: "/pokemon-game-night", label: "Game night", wide: true },
  { href: "/pokemon-family-games", label: "Family games", wide: false },
  { href: "/pokemon-maths", label: "Maths", wide: false },
  { href: "/pokemon-story-time", label: "Stories", wide: false },
  { href: "/pokemon-league-night", label: "League", wide: true },
  { href: "/app", label: "The app", wide: false },
];

const MOBILE_NAV = [
  ...NAV.map(({ href, label }) => ({ href, label: label === "League" ? "League night" : label === "Stories" ? "Story time" : label })),
  { href: "/tools/binder-check", label: "Binder check" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-rule/80 bg-ground/90 backdrop-blur-md">
      <div className="relative">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Sprout />
          <span className="text-xl font-semibold tracking-tight wd-condensed">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`${n.wide ? "hidden lg:inline-flex" : ""} whitespace-nowrap rounded-full px-3 py-2 text-[0.95rem] font-semibold text-ink-soft transition-colors hover:bg-sticker hover:text-ink`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <GetAppButton placement="header" className="btn btn-primary ml-auto min-h-10 px-4 text-sm sm:min-h-10 md:ml-2">
          Get the family app
        </GetAppButton>
        <MobileMenu items={MOBILE_NAV} />
      </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 bg-ink text-[#e9e4dc]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Sprout />
              <span className="text-xl font-semibold text-surface wd-condensed">{site.name}</span>
            </div>
            <p className="mt-4 max-w-[34ch] text-[1.05rem] leading-relaxed">
              {site.positioning} A family app for the card hobby, and plain-English guides for parents.
            </p>
          </div>

          <nav aria-label="The path" className="flex flex-col gap-2.5 text-[0.95rem]">
            <span className="font-bold text-surface">The path</span>
            {PATH.map((id) => (
              <Link key={id} href={`/guides#${id}`} className="hover:text-surface">
                {CLUSTERS[id].step}. {CLUSTERS[id].title}
              </Link>
            ))}
          </nav>

          <nav aria-label="Together" className="flex flex-col gap-2.5 text-[0.95rem]">
            <span className="font-bold text-surface">Together</span>
            {HUBS.map((h) => (
              <Link key={h.slug} href={`/${h.slug}`} className="hover:text-surface">
                {h.word}
              </Link>
            ))}
          </nav>

          <nav aria-label="More" className="flex flex-col gap-2.5 text-[0.95rem]">
            <span className="font-bold text-surface">More</span>
            <Link href="/app" className="hover:text-surface">The family app</Link>
            <Link href="/guides#shelf" className="hover:text-surface">Safety and money</Link>
            <Link href="/tools/binder-check" className="hover:text-surface">Binder check</Link>
            <Link href="/about" className="hover:text-surface">About</Link>
            <Link href="/legal/privacy" className="hover:text-surface">Privacy</Link>
            <Link href="/legal/terms" className="hover:text-surface">Terms</Link>
          </nav>
        </div>

        <p className="mt-8 border-t border-white/15 pt-5 text-[0.8rem] leading-relaxed text-[#bdb6aa]">
          {site.disclaimer} Card prices are TCGplayer market prices on the date shown and move daily.
        </p>
      </div>
    </footer>
  );
}
