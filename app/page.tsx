import Link from "next/link";
import { PhoneFrame } from "@/components/app-ui/PhoneFrame";
import { VaultMock, TradeScaleMock, BudgetMock } from "@/components/app-ui/mocks";
import { Waitlist } from "@/components/site/Waitlist";
import { allGuides, CLUSTERS } from "@/lib/guides";

export default function Home() {
  const featured = allGuides().slice(0, 4);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-12">
          <div className="min-w-0 flex-[999_1_420px]">
            <h1 className="font-display max-w-[22ch] text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.05] font-semibold">
              Your kid&rsquo;s cards, finally explained to you.
            </h1>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-soft">
              Which ones are fake. Which should never go to school. Why $40 of booster packs
              keeps turning into $11 of cardboard. And how to play the thing with them without
              learning a rulebook.
            </p>
            <p className="mt-4 max-w-[56ch] leading-relaxed text-ink-soft">
              Every card app is built for the adult collector. This one is built for the person
              paying.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="#waitlist"
                className="inline-flex h-12 items-center rounded-xl bg-honey px-5 font-bold text-ink transition-colors hover:bg-honey-deep"
              >
                Get it when it launches
              </Link>
              <Link
                href="/guides"
                className="inline-flex h-12 items-center rounded-xl border border-ink px-5 font-bold text-ink transition-colors hover:bg-surface"
              >
                Read the free guides
              </Link>
            </div>
            <p className="mt-4 text-sm text-ink-muted">
              The guides are free and always will be. The app is in build — iPhone and iPad
              first, Android after.
            </p>
          </div>

          <div className="mx-auto flex-[1_1_280px]">
            <PhoneFrame label="Home Vault, on a parent's phone">
              <VaultMock />
            </PhoneFrame>
          </div>
        </div>
      </section>

      {/* ── The three problems ───────────────────────────────── */}
      <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="font-display max-w-[30ch] text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight font-semibold">
          Three things that go wrong, and what the app does about each
        </h2>

        <div className="mt-12 flex flex-col gap-20">
          <Problem
            heading="A $77 card went to school in a backpack"
            body="Scan a card and it lands in one of two places on its own, against a dollar line you set. Over the line, it&rsquo;s a keeper and it stays home. Under it, or a duplicate, it&rsquo;s safe to swap. Your child never sees a price — a Vault card is &ldquo;a keeper&rdquo;, not &ldquo;$28&rdquo;."
            mock={<VaultMock />}
            mockLabel="Vault and Swap, split automatically"
            link={{ href: "/guides", label: "Read: should they take cards to school?" }}
          />
          <Problem
            heading="They traded their best card for three bad ones"
            body="Both sides of a swap go in and a beam tilts with the gap. Green inside about 15%, a reason in words when it isn&rsquo;t, and anything from the Vault needs you before it goes anywhere. It works for a seven-year-old with all the text taken away."
            mock={<TradeScaleMock />}
            mockLabel="The Fair Trade check"
            reverse
            link={{ href: "/tools/binder-check", label: "Free: is their binder safe for school?" }}
          />
          <Problem
            heading="You have no idea what you've spent"
            body="Log what you buy and the app reconciles pack spend against what actually came out of the packs. It produces the one number that changes behaviour, and it is almost always uncomfortable."
            mock={<BudgetMock />}
            mockLabel="Packs versus singles, this month"
            link={{ href: "/guides", label: "Read: are booster packs a rip-off?" }}
          />
        </div>
      </section>

      {/* ── Guides ───────────────────────────────────────────── */}
      {featured.length > 0 && (
        <section className="border-y border-rule bg-surface-warm">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display max-w-[26ch] text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight font-semibold">
                Start with the question you actually have
              </h2>
              <Link href="/guides" className="font-semibold text-ink underline decoration-honey decoration-2 underline-offset-4">
                All guides
              </Link>
            </div>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {featured.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className="flex h-full flex-col gap-2 rounded-2xl border border-rule bg-surface p-5 transition-colors hover:border-rule-strong"
                  >
                    <span className="text-xs font-bold tracking-wide text-ink-muted uppercase">
                      {CLUSTERS[g.cluster].label}
                    </span>
                    <span className="font-display text-xl leading-snug font-semibold">
                      {g.question}
                    </span>
                    <span className="text-sm leading-relaxed text-ink-soft">{g.description}</span>
                    <span className="mt-auto pt-2 text-xs font-semibold text-ink-muted">
                      {g.readingMinutes} min read
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── Free tool ────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-rule-strong bg-surface p-8 sm:p-12">
          <div className="flex flex-wrap items-center gap-10">
            <div className="min-w-0 flex-[999_1_360px]">
              <h2 className="font-display max-w-[24ch] text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-semibold">
                Four questions, no signup: is their binder safe to take to school?
              </h2>
              <p className="mt-4 max-w-[54ch] leading-relaxed text-ink-soft">
                Most parents find at least one card they didn&rsquo;t know was worth
                protecting. It takes about a minute and we don&rsquo;t ask who you are.
              </p>
              <Link
                href="/tools/binder-check"
                className="mt-6 inline-flex h-12 items-center rounded-xl bg-honey px-5 font-bold text-ink transition-colors hover:bg-honey-deep"
              >
                Run the check
              </Link>
            </div>
            <div className="flex-[1_1_200px] text-sm leading-relaxed text-ink-soft">
              <p className="font-semibold text-ink">It asks about:</p>
              <ul className="mt-3 flex flex-col gap-2">
                <li>— whether anything in there is a chase card</li>
                <li>— how trades get decided at their school</li>
                <li>— whether anything arrived from a marketplace</li>
                <li>— what happens when a card goes missing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Waitlist ─────────────────────────────────────────── */}
      <section id="waitlist" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-12">
          <div className="min-w-0 flex-[999_1_380px]">
            <h2 className="font-display max-w-[24ch] text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight font-semibold">
              There&rsquo;s no app to download yet. That&rsquo;s deliberate.
            </h2>
            <div className="mt-5 flex max-w-[58ch] flex-col gap-4 leading-relaxed text-ink-soft">
              <p>
                The guides are being written first, in public, because they&rsquo;re how we find
                out which problems parents actually have — rather than guessing and building the
                wrong thing twice.
              </p>
              <p>
                Join the list and you get one email when it&rsquo;s installable. The three
                questions on the form decide the build order, and they&rsquo;re the reason it
                isn&rsquo;t just a box for your address.
              </p>
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_360px]">
            <Waitlist source="home" />
          </div>
        </div>
      </section>
    </>
  );
}

function Problem({
  heading,
  body,
  mock,
  mockLabel,
  reverse = false,
  link,
}: {
  heading: string;
  body: string;
  mock: React.ReactNode;
  mockLabel: string;
  reverse?: boolean;
  link: { href: string; label: string };
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-10 ${reverse ? "sm:flex-row-reverse" : ""}`}
    >
      <div className="min-w-0 flex-[999_1_380px]">
        <h3 className="font-display max-w-[26ch] text-2xl leading-snug font-semibold">
          {heading}
        </h3>
        <p
          className="mt-4 max-w-[58ch] leading-relaxed text-ink-soft"
          dangerouslySetInnerHTML={{ __html: body }}
        />
        <Link
          href={link.href}
          className="mt-5 inline-block font-semibold text-ink underline decoration-honey decoration-2 underline-offset-4"
        >
          {link.label}
        </Link>
      </div>
      <div className="mx-auto flex-[1_1_260px]">
        <PhoneFrame label={mockLabel}>{mock}</PhoneFrame>
      </div>
    </div>
  );
}
