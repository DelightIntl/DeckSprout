"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";
import { announceEngaged } from "@/lib/engagement";

/**
 * Fires once when a guide has actually been read: 75% scrolled AND 30 seconds
 * on page. A pageview tells us a parent arrived; this tells us the guide held
 * them, which is the only version worth optimising for.
 */
export function ReadTracker({ slug, cluster }: { slug: string; cluster: string }) {
  const fired = useRef(false);
  const deep = useRef(false);
  const dwelt = useRef(false);

  useEffect(() => {
    const maybeFire = () => {
      if (fired.current || !deep.current || !dwelt.current) return;
      fired.current = true;
      track({ name: "guide_read", props: { slug, cluster } });
      announceEngaged({ trigger: "guide_read", context: slug });
    };

    const timer = window.setTimeout(() => {
      dwelt.current = true;
      maybeFire();
    }, 30_000);

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.75) {
        deep.current = true;
        maybeFire();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [slug, cluster]);

  return null;
}
