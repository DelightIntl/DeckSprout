"use client";

import Script from "next/script";

/*
 * Meta and TikTok pixels, on the ad landing page only and never anywhere a child might be.
 * Both stay off until their IDs are set (NEXT_PUBLIC_META_PIXEL_ID, NEXT_PUBLIC_TIKTOK_PIXEL_ID),
 * so nothing is loaded by default. Update the privacy policy before switching either on.
 */

const META = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
const TIKTOK = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID ?? "";

type Fbq = (...args: unknown[]) => void;
type Ttq = { track: (event: string, props?: Record<string, unknown>) => void };

/** A completed early-access signup: the conversion each ad platform optimizes for. */
export function adLead(props: { angle: string; payIntent: string }) {
  try {
    const w = window as unknown as { fbq?: Fbq; ttq?: Ttq };
    w.fbq?.("track", "Lead", { content_category: props.angle, content_name: props.payIntent });
    w.ttq?.track("CompleteRegistration", { content_id: props.angle, description: props.payIntent });
  } catch {
    // Measurement must never break the form.
  }
}

export function AdPixels() {
  return (
    <>
      {META && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META}');fbq('track','PageView');`}
        </Script>
      )}
      {TIKTOK && (
        <Script id="tiktok-pixel" strategy="afterInteractive">
          {`!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=r;ttq._t=ttq._t||{};ttq._t[e]=+new Date;ttq._o=ttq._o||{};ttq._o[e]=n||{};var o=d.createElement("script");o.type="text/javascript";o.async=!0;o.src=r+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load('${TIKTOK}');ttq.page();}(window,document,'ttq');`}
        </Script>
      )}
    </>
  );
}
