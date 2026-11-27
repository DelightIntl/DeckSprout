import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this website collects, which is almost nothing.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-tight font-semibold">
        Privacy
      </h1>
      <div className="prose-sprout mt-10">
        <p>
          This is a website with no accounts and no login. It collects two things, and this page
          is the whole list.
        </p>

        <h2>If you join the family list</h2>
        <p>
          We store your email address and the answers you tap on the way: whether you&rsquo;re a
          parent, grandparent or teacher, an age range, where your family is with the game, what
          you&rsquo;d like help with, and the page you were on. We use them to send you a short
          guide each week that fits, and to decide which guides to write next. We do not sell
          them, share them, or use them for anything else. Ask us and we will delete them.
        </p>
        <p>
          If you tick the boxes about a family app or a 15-minute chat, we note that too, and
          only contact you about those if you ticked them.
        </p>
        <h2>On your device</h2>
        <p>
          So that box doesn&rsquo;t pester you, your browser remembers whether you closed it or
          joined, in local storage on your own device. It is not a tracking cookie, it is never
          sent to us, and clearing your browser data removes it.
        </p>
        <p>
          We never ask for a child&rsquo;s name, birth date, school, or photograph on this
          website. An age range is the most specific thing we ever want.
        </p>

        <h2>Analytics</h2>
        <p>
          We measure which pages get read and which buttons get pressed, using privacy-preserving
          analytics that do not set advertising cookies or build a profile of you across other
          websites. We record events like &ldquo;a guide was read to the end&rdquo; and
          &ldquo;someone finished the binder check&rdquo;. We cannot tie those to you personally.
        </p>

        <h2>What this site does not do</h2>
        <ul>
          <li>No advertising networks, retargeting pixels, or third-party ad cookies.</li>
          <li>No session recording and no heatmaps.</li>
          <li>No data used to train a model.</li>
          <li>No accounts, so nothing to breach beyond a list of email addresses.</li>
        </ul>

        <h2>Children</h2>
        <p>
          This website is written for adults. It is not directed at children and we do not
          knowingly collect anything from them. If you believe a child has submitted their
          details, contact us and we will remove them.
        </p>

        <h2>Contact</h2>
        <p>
          Email <strong>hello@decksprout.com</strong> to ask what we hold, or to have it deleted.
        </p>
      </div>
    </div>
  );
}
