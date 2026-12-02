import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What the DeckSprout app and this website collect, and why.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-tight font-semibold">
        Privacy
      </h1>
      <div className="prose-sprout mt-8">
        <p>
          This page covers the DeckSprout app and this website. The website has no accounts. The
          app has one account per family, held by a parent. Both collect as little as they can,
          and this page is the whole list.
        </p>

        <h2>The DeckSprout app</h2>
        <p>
          A parent or guardian, 18 or over, creates the account. Children never sign up, never
          get their own login, and never give us an email address.
        </p>
        <h3>What the app stores in your family&rsquo;s account</h3>
        <ul>
          <li>
            <strong>The parent account:</strong> your email address and a display name. If you
            sign in with Apple or Google we receive the email address they share with us (Apple
            lets you hide yours). Your parent PIN is stored only as a salted hash.
          </li>
          <li>
            <strong>Child profiles:</strong> a nickname you choose, an age band (such as
            &ldquo;9&ndash;11&rdquo;), a Pok&eacute;mon picture as their avatar, the interests
            and experience level you pick, and the settings you set for them. Never a real name,
            birth date, school, photo or location.
          </li>
          <li>
            <strong>What the family does in the app:</strong> cards in the collection and their
            condition, binders, decks, wishlists and notes; quests, points, rewards and requests
            between parent and child; badges; and learning progress in the Academy. This is what
            lets a parent see their child&rsquo;s week.
          </li>
        </ul>
        <h3>What stays on the device</h3>
        <p>
          Card photos and camera frames are read on the device to recognise the card. They are
          never uploaded and never kept. The app also keeps a local copy of your family&rsquo;s
          data so it works offline.
        </p>
        <h3>Who else is involved</h3>
        <ul>
          <li>
            <strong>Supabase</strong> hosts the account database and sign-in. It processes the
            data above only to run the app for us.
          </li>
          <li>
            <strong>TCGdex</strong> and <strong>pokemontcg.io</strong> supply card details,
            pictures and market prices. The app asks them for a card or a set; it never sends
            them anything about your family. Like any website, they see the device&rsquo;s IP
            address.
          </li>
          <li>
            <strong>Apple or Google</strong>, only if you choose to sign in with them.
          </li>
        </ul>
        <h3>What the app does not do</h3>
        <ul>
          <li>No advertising, no ad networks and no tracking across other apps or websites.</li>
          <li>No analytics inside the app, and no session recording.</li>
          <li>No chat, no messaging and no contact with other families. Children cannot see
            or reach anyone outside their own family.</li>
          <li>No purchases inside Kid Mode. Every link out of the app in Kid Mode asks for the
            parent PIN first.</li>
          <li>We do not sell or share your data, and we do not use it to train a model.</li>
        </ul>
        <h3>Your choices</h3>
        <p>
          A parent can edit or remove any child profile at any time. <strong>Delete
          account</strong>, in Family &rarr; Account in the app, permanently deletes the account,
          every child profile and everything recorded for them, straight away. You can also email
          us to ask what we hold or to have it deleted.
        </p>

        <h2>This website</h2>
        <h3>If you join the family list</h3>
        <p>
          We store your email address and the answers you tap on the way: whether you&rsquo;re a
          parent, grandparent or teacher, an age range, where your family is with the game, what
          you&rsquo;d like help with, and the page you were on. We use them to send one guide
          matched to your interests and to decide which guides to write next. We do not sell
          them, share them, or use them for anything else. Ask us and we will delete them.
        </p>
        <p>
          If you tick the family-app box, we note your interest and phone platform so we can
          contact you when the app is available.
        </p>
        <h3>On your device</h3>
        <p>
          So that box doesn&rsquo;t pester you, your browser remembers whether you closed it or
          joined, in local storage on your own device. It is not a tracking cookie, it is never
          sent to us, and clearing your browser data removes it.
        </p>
        <p>
          We never ask for a child&rsquo;s name, birth date, school, or photograph on this
          website. An age range is the most specific thing we ever want.
        </p>

        <h3>Analytics</h3>
        <p>
          We measure which pages get read and which buttons get pressed, using privacy-preserving
          analytics that do not set advertising cookies or build a profile of you across other
          websites. We record events like &ldquo;a guide was read to the end&rdquo; and
          &ldquo;someone finished the binder check&rdquo;. We cannot tie those to you personally.
        </p>

        <h3>What this site does not do</h3>
        <ul>
          <li>No advertising networks, retargeting pixels, or third-party ad cookies.</li>
          <li>No session recording and no heatmaps.</li>
          <li>No data used to train a model.</li>
          <li>No accounts on the website itself.</li>
        </ul>

        <h2>Children</h2>
        <p>
          This website is written for adults and is not directed at children. The app is used
          by children only inside a family account a parent controls: the parent creates every
          child profile, chooses what it holds, and can delete it. We collect from children only
          what the app needs to work &mdash; their in-app activity, under a nickname &mdash; and
          nothing that identifies them in the real world. If you believe a child has given us
          their details some other way, contact us and we will remove them.
        </p>

        <h2>Contact</h2>
        <p>
          Email <strong>hello@decksprout.com</strong> to ask what we hold, or to have it deleted.
        </p>
      </div>
    </div>
  );
}
