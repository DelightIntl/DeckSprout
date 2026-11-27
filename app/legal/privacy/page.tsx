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

        <h2>If you join the waitlist</h2>
        <p>
          We store your email address, an age range for your child, which problem you picked, and
          which page you were on. We use it to email you once when the app is installable, and to
          decide what to build first. We do not sell it, share it, or send anything else to it.
          Ask us and we will delete it.
        </p>
        <p>
          If you answer the short questions in the box that sometimes appears after a guide, we
          also store your answers: whether an app would be worth paying for, whether you&rsquo;d
          like the guide emails, whether you&rsquo;d do a call, and what made the box appear.
          Holding a founding place takes no card and commits you to nothing.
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
          &ldquo;someone opened the pricing page&rdquo;. We cannot tie those to you personally.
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
