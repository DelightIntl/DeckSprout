"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Page view (with the ad that sent them), and the moment the price section is actually seen. */
export function EarlyAccessTracker({ angle, price }: { angle: string; price: string }) {
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    track({
      name: "landing_page_view",
      props: { angle, price, utm_source: (q.get("utm_source") ?? "").slice(0, 100), utm_content: (q.get("utm_content") ?? "").slice(0, 100) },
    });

    const pricing = document.getElementById("pricing");
    let seen = false;
    const io = pricing
      ? new IntersectionObserver(
          (entries) => {
            if (!seen && entries.some((e) => e.isIntersecting)) {
              seen = true;
              track({ name: "pricing_viewed", props: { angle, price } });
              io?.disconnect();
            }
          },
          { threshold: 0.4 },
        )
      : null;
    if (pricing) io?.observe(pricing);

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-early-cta]");
      if (el) track({ name: "early_access_clicked", props: { angle, price, placement: el.dataset.earlyCta ?? "" } });
    };
    document.addEventListener("click", onClick);
    return () => {
      io?.disconnect();
      document.removeEventListener("click", onClick);
    };
  }, [angle, price]);
  return null;
}
