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
