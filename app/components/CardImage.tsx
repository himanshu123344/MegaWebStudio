import Image from "next/image";

/**
 * Cover image that fills its (relatively positioned) parent.
 * Local /images are optimised with next/image; admin-entered external URLs fall back to <img>.
 */
export default function CardImage({
  src,
  alt,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  className = "",
  fit = "cover",
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** "contain" shows the whole picture inside the box instead of cropping it. */
  fit?: "cover" | "contain";
}) {
  const cls = `${fit === "contain" ? "object-contain" : "object-cover"} ${className}`;
  if (src.startsWith("/")) {
    return <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className={cls} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- external URL entered in the admin panel
    <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} className={`absolute inset-0 w-full h-full ${cls}`} />
  );
}

/** The whole picture at its own shape (nothing cropped), full width of its parent. */
export function FullImage({ src, alt, sizes, priority = false, className = "" }: { src: string; alt: string; sizes: string; priority?: boolean; className?: string }) {
  if (src.startsWith("/")) {
    // width/height only reserve space; the real shape comes from the picture (height: auto).
    return <Image src={src} alt={alt} width={1600} height={900} sizes={sizes} preload={priority} className={`block w-full h-auto ${className}`} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- external URL entered in the admin panel
    <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} className={`block w-full h-auto ${className}`} />
  );
}
