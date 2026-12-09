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
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const cls = `object-cover ${className}`;
  if (src.startsWith("/")) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cls} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- external URL entered in the admin panel
    <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} className={`absolute inset-0 w-full h-full ${cls}`} />
  );
}
