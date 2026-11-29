/* eslint-disable @next/next/no-img-element -- real app screenshots, sized by their frame */

/**
 * Real DeckSprout screenshots in a plain device frame (no brand marks). Shots live in
 * /public/app and come from the app itself on iPhone and iPad.
 */
export function Phone({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`device-phone ${className}`}>
      <img src={src} alt={alt} width={620} height={1348} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
    </div>
  );
}

export function Tablet({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`device-tablet ${className}`}>
      <img src={src} alt={alt} width={1000} height={1394} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
    </div>
  );
}

type Shot = { src: string; alt: string };

/**
 * iPad and iPhone as twins: upright, side by side, standing on one shared base, so the two
 * screens read as the same app on two devices rather than one stacked under the other.
 */
export function DevicePair({ tablet, phone, className = "", priority = false, phoneFirst = false }: { tablet: Shot; phone: Shot; className?: string; priority?: boolean; phoneFirst?: boolean }) {
  return (
    <div className={`device-pair ${className}`}>
      <div className={`relative z-[1] flex items-end justify-center gap-[4%] px-[3%] ${phoneFirst ? "flex-row-reverse" : ""}`}>
        <Tablet src={tablet.src} alt={tablet.alt} className="w-[64%]" priority={priority} />
        <Phone src={phone.src} alt={phone.alt} className="w-[27%]" priority={priority} />
      </div>
      <span aria-hidden="true" className="device-base" />
    </div>
  );
}
