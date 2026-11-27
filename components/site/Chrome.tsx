import Link from "next/link";
import { site } from "@/lib/site";

function Sprout() {
  return (
    <span
      aria-hidden="true"
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-vault"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#192220" strokeWidth="2">
        <path d="M12 21V11M12 11c0-3 2-5 5-5 0 3-2 5-5 5ZM12 11c0-3-2-5-5-5 0 3 2 5 5 5Z" />
      </svg>
    </span>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-rule bg-ground/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Sprout />
          <span className="font-display text-lg font-semibold">{site.name}</span>
        </Link>

        <nav className="ml-auto flex items-center gap-1 sm:gap-4">
          <Link
            href="/guides"
            className="rounded-lg px-2 py-1.5 text-sm font-semibold text-ink-soft hover:text-ink"
          >
            Guides
          </Link>
          <Link
            href="/tools/binder-check"
            className="hidden rounded-lg px-2 py-1.5 text-sm font-semibold text-ink-soft hover:text-ink sm:block"
          >
            Free check
          </Link>
          <Link
            href="/pricing"
            className="hidden rounded-lg px-2 py-1.5 text-sm font-semibold text-ink-soft hover:text-ink sm:block"
          >
            Pricing
          </Link>
          <Link
            href="/#waitlist"
            className="inline-flex h-10 items-center rounded-xl bg-honey px-3.5 text-sm font-bold text-ink transition-colors hover:bg-honey-deep"
          >
            Get the app
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-10">
          <div className="min-w-0 max-w-sm flex-1">
            <div className="flex items-center gap-2.5">
              <Sprout />
              <span className="font-display text-lg font-semibold">{site.name}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Every card app is built for the collector. This one is built for the person
              paying.
            </p>
          </div>

          <nav className="flex flex-col gap-2 text-sm">
            <span className="text-xs font-bold tracking-wide text-ink-soft uppercase">Read</span>
            <Link href="/guides" className="text-ink-soft hover:text-ink">All guides</Link>
            <Link href="/tools/binder-check" className="text-ink-soft hover:text-ink">Binder check</Link>
            <Link href="/pricing" className="text-ink-soft hover:text-ink">Pricing</Link>
          </nav>

          <nav className="flex flex-col gap-2 text-sm">
            <span className="text-xs font-bold tracking-wide text-ink-soft uppercase">More</span>
            <Link href="/about" className="text-ink-soft hover:text-ink">About</Link>
            <Link href="/legal/privacy" className="text-ink-soft hover:text-ink">Privacy</Link>
            <Link href="/legal/terms" className="text-ink-soft hover:text-ink">Terms</Link>
          </nav>
        </div>

        <p className="mt-10 border-t border-rule pt-6 text-xs leading-relaxed text-ink-muted">
          {site.disclaimer} Card names, sets and numbers come from public card data; prices are
          indicative and move daily.
        </p>
      </div>
    </footer>
  );
}
