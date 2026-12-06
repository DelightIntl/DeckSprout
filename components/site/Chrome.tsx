import Link from "next/link";
import { site } from "@/lib/site";
import { CLUSTERS, PATH } from "@/lib/guides";
import { HUBS } from "@/lib/hubs";
import { GetAppButton } from "./AppCta";
import { MobileMenu } from "./MobileMenu";
import { NavMenu } from "./NavMenu";
import { MascotMark, Wordmark } from "./Brand";

/**
 * Three places to go, plus the one button. The five topic hubs used to sit in the bar as five
 * more links, which read as a list of topics rather than a way around the site. They are all
 * the same thing — something to do together — so they live behind one "Together" menu.
 */
/** The hubs, in the order they are written. `word` is each hub's own name for itself. */
const TOGETHER = HUBS.map((h) => ({ href: `/${h.slug}`, label: h.word, hint: h.title }));

/** The sheet on phones shows the same three, with the hubs spelled out under their heading. */
const MOBILE_NAV = [
  { href: "/guides", label: "The path" },
  { href: "/app", label: "The app" },
  { section: "Together" as const },
  ...TOGETHER.map(({ href, label }) => ({ href, label })),
  { section: "Tools" as const },
  { href: "/tools/binder-check", label: "Binder check" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-rule/80 bg-ground/90 backdrop-blur-md">
      <div className="relative">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        {/* The lockup is kept narrow: the nav is already tight at the md breakpoint. */}
        <Link href="/" aria-label={`${site.name} — home`} className="flex shrink-0 items-center gap-1.5 py-1">
          <MascotMark size={32} />
          <Wordmark width={108} className="mt-[1px]" />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 md:flex">
          <Link
            href="/guides"
            className="rounded-full px-3 py-2 text-[0.95rem] font-semibold whitespace-nowrap text-ink-soft transition-colors hover:bg-sticker hover:text-ink"
          >
            The path
          </Link>
          <NavMenu label="Together" items={TOGETHER} />
          <Link
            href="/app"
            className="rounded-full px-3 py-2 text-[0.95rem] font-semibold whitespace-nowrap text-ink-soft transition-colors hover:bg-sticker hover:text-ink"
          >
            The app
          </Link>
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
            {/* The dark lettering set: "Deck" reads cream on the ink panel. */}
            <div className="flex items-center gap-2">
              <MascotMark size={36} />
              <Wordmark width={132} dark />
            </div>
            <p className="mt-4 max-w-[34ch] text-[1.05rem] leading-relaxed">
              {site.positioning} A family app for the card hobby, and plain-English guides for parents.
            </p>
          </div>

          <nav aria-label="The path" className="flex flex-col gap-2.5 text-[0.95rem]">
            <span className="font-semibold text-surface">The path</span>
            {PATH.map((id) => (
              <Link key={id} href={`/guides#${id}`} className="hover:text-surface">
                {CLUSTERS[id].step}. {CLUSTERS[id].title}
              </Link>
            ))}
          </nav>

          <nav aria-label="Together" className="flex flex-col gap-2.5 text-[0.95rem]">
            <span className="font-semibold text-surface">Together</span>
            {HUBS.map((h) => (
              <Link key={h.slug} href={`/${h.slug}`} className="hover:text-surface">
                {h.word}
              </Link>
            ))}
          </nav>

          <nav aria-label="More" className="flex flex-col gap-2.5 text-[0.95rem]">
            <span className="font-semibold text-surface">More</span>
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
