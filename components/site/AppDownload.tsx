import { StoreButtons } from "./AppCta";
import { Sprout } from "./Brand";
import { Phone } from "./Device";
import { site } from "@/lib/site";

const POINTS = [
  "For parents: the Parent hub, starter boxes and gift ideas",
  "Children scan the cards they own and sort them into binders",
  "No ads, no chat, nothing sold. Your family’s data stays yours",
];

/**
 * The site's one call to action: get the family app. A night panel like the app's own heroes,
 * with a real screenshot, three plain promises and the store buttons.
 */
export function AppDownload({ title = "Get the DeckSprout family app", shot = "/app/iphone-kidhome.webp", alt = "A child’s home in the DeckSprout app", compact = false }: { title?: string; shot?: string; alt?: string; compact?: boolean }) {
  if (compact) {
    // Inside a reading column (a guide, the quiz, About): one row, a small phone beside the words.
    return (
      <section className="pattern-stars-night relative flex items-center gap-5 overflow-hidden rounded-[28px] bg-night-guided p-6 text-surface sm:p-8">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold tracking-[0.14em] text-sticker-mid uppercase">{site.appStore ? "Family app" : "Coming soon · Family app"}</p>
          <h2 className="mt-1.5 text-[clamp(1.5rem,3.4vw,2.1rem)] leading-[1.05] font-semibold text-surface">{title}</h2>
          <p className="mt-2 max-w-[44ch] leading-relaxed text-[#eadbcd]">Every guide is in the app too, alongside a hub that learns what your child loves.</p>
          <StoreButtons tone="dark" className="mt-5" placement="download-compact" />
        </div>
        <div className="relative hidden w-[130px] shrink-0 sm:block">
          <Phone src={shot} alt={alt} className="rotate-[4deg]" />
          <Sprout pose="card-reveal" width="53%" className="pointer-events-none absolute bottom-[-2%] left-[-30%]" />
        </div>
      </section>
    );
  }
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="pattern-stars-night relative overflow-hidden rounded-[32px] bg-night-guided px-6 py-10 text-surface sm:px-10 md:grid md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-10 md:py-12">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-sticker-mid uppercase sm:text-sm">{site.appStore ? "Family app" : "Coming soon · Family app"}</p>
          <h2 className="mt-2 max-w-[18ch] text-[clamp(1.9rem,4.2vw,2.9rem)] leading-[1.02] font-semibold text-surface">{title}</h2>
          <ul className="mt-5 space-y-2.5">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3 text-[1.02rem] leading-snug text-[#eadbcd]">
                <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-sticker" />
                {p}
              </li>
            ))}
          </ul>
          <StoreButtons tone="dark" className="mt-7" placement="download-panel" />
          <p className="mt-4 text-sm text-[#cbb7a4]">For iPhone, iPad and Android. One family account for every child.</p>
        </div>
        <div className="relative mt-10 flex justify-center md:mt-0" aria-hidden="false">
          <span aria-hidden="true" className="absolute top-[12%] left-1/2 h-[70%] w-[80%] -translate-x-1/2 rounded-full bg-sticker/25 blur-3xl" />
          <Phone src={shot} alt={alt} className="relative w-[58%] max-w-[250px] rotate-[3deg] md:w-[72%]" />
          {/* Sprout hands the phone over. */}
          <Sprout pose="card-reveal" width="31%" className="pointer-events-none absolute bottom-[-2%] left-[2%] max-w-[138px] md:left-[-4%]" />
        </div>
      </div>
    </section>
  );
}
