import Link from "next/link";
import { site } from "@/lib/site";

function AppleMark() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.37 12.62c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.83-.81-3-.79-1.55.02-2.97.9-3.77 2.28-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.66ZM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.01.61-2.66 1.37-.58.67-1.09 1.75-.96 2.79 1.02.08 2.05-.52 2.68-1.27Z" />
    </svg>
  );
}

function PlayMark() {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.2 2.6c-.3.3-.45.78-.45 1.4v16c0 .62.15 1.1.45 1.4l.07.07L13.2 12.5v-.2L4.27 2.53l-.07.07ZM16.2 15.5l-3-3v-.2l3-3 .07.04 3.55 2.02c1.01.57 1.01 1.52 0 2.1l-3.55 2.01-.07.03ZM16.27 15.47 13.2 12.4l-9 9c.33.35.88.4 1.5.05l10.57-5.98M16.27 9.33 5.7 3.35c-.62-.35-1.17-.3-1.5.05l9 9 3.07-3.07Z" />
    </svg>
  );
}

/**
 * The two store buttons. Until the app is live in a store, each one leads to the launch list
 * on /app so a parent can be told the moment it is out. Ink capsules, never the stores' badges.
 */
export function StoreButtons({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const cls =
    tone === "dark"
      ? "bg-surface text-ink hover:bg-sticker"
      : "bg-ink text-surface hover:bg-[#3a3d33]";
  const btn = `inline-flex min-h-12 items-center gap-2.5 rounded-full px-5 text-[0.98rem] font-bold shadow-[var(--shadow-card)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 ${cls}`;
  const ios = site.appStore || "/app#download";
  const android = site.playStore || "/app#download";
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <Link href={ios} className={btn}>
        <AppleMark />
        <span className="flex flex-col leading-none">
          <span className="text-[0.68rem] font-semibold opacity-75">{site.appStore ? "Download on the" : "Coming soon to the"}</span>
          <span className="mt-0.5">App Store</span>
        </span>
      </Link>
      <Link href={android} className={btn}>
        <PlayMark />
        <span className="flex flex-col leading-none">
          <span className="text-[0.68rem] font-semibold opacity-75">{site.playStore ? "Get it on" : "Coming soon to"}</span>
          <span className="mt-0.5">Google Play</span>
        </span>
      </Link>
    </div>
  );
}

/** The short primary call to action used in the header and heroes. */
export function GetAppButton({ className = "btn btn-primary", children = "Get the free app" }: { className?: string; children?: React.ReactNode }) {
  return (
    <Link href={site.appStore || "/app#download"} className={className}>
      {children}
    </Link>
  );
}
