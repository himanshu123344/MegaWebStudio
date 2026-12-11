/** Social profiles shown on the site, drawn inline (lucide no longer ships brand icons). */
import { SOCIAL_KEYS, type SocialLinks } from "@/lib/site";

export const SOCIAL: Record<string, { label: string; path?: string; text?: string }> = {
  facebook: {
    label: "Facebook",
    path: "M14 8.5V6.8c0-.8.5-1.3 1.4-1.3H17V2.2C16.6 2.1 15.4 2 14 2c-2.9 0-4.6 1.7-4.6 4.7v1.8H6.5V12h2.9v10H14V12h2.8l.4-3.5H14Z",
  },
  instagram: {
    label: "Instagram",
    path: "M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1C3.7 15 3.6 14.7 3.6 12s0-3 .1-4.1c.1-2.7 1.4-4 4.1-4.1 1.1-.1 1.4-.1 4.2-.2ZM12 2C9.3 2 8.9 2 7.9 2.1 4.2 2.2 2.2 4.2 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.1 3.7 2.1 5.7 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.7-.1 5.7-2.1 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.1-3.7-2.1-5.7-5.8-5.8C15.1 2 14.7 2 12 2Z",
  },
  linkedin: {
    label: "LinkedIn",
    path: "M5 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V21h-4V9.5Z",
  },
  upwork: { label: "Upwork", text: "Up" },
  fiverr: { label: "Fiverr", text: "fi" },
  behance: {
    label: "Behance",
    path: "M8.2 11.2c.9-.4 1.4-1.1 1.4-2.2 0-2-1.5-2.6-3.3-2.6H1v11.2h5.5c2 0 3.8-1 3.8-3.2 0-1.4-.7-2.5-2.1-3.2ZM3.5 8.3h2.4c.9 0 1.6.3 1.6 1.2 0 .9-.6 1.3-1.5 1.3H3.5V8.3Zm2.6 7.3H3.5v-3h2.6c1 0 1.8.4 1.8 1.5s-.8 1.5-1.8 1.5ZM16.9 9.3c-2.6 0-4.3 1.9-4.3 4.3 0 2.6 1.6 4.3 4.3 4.3 2 0 3.3-.9 3.9-2.8h-2c-.2.7-1.1 1.1-1.8 1.1-1.3 0-2.1-.8-2.1-2.1h6c.2-2.6-1.3-4.8-4-4.8Zm-1.9 3.6c.1-1.1.8-1.7 1.9-1.7 1.1 0 1.7.7 1.8 1.7H15ZM14.6 6.9h4.8v1.2h-4.8Z",
  },
  twitter: {
    label: "X (Twitter)",
    path: "M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.3-8.3L1 2h6.3l4.4 5.8L18.9 2Zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20Z",
  },
  youtube: {
    label: "YouTube",
    path: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.1V8.9l5.8 3.1-5.8 3.1Z",
  },
};

// Profiles appear once their URL is saved in Admin → Settings; order follows SOCIAL_KEYS.
const SHOWN = new Set<string>(SOCIAL_KEYS);

export function shownSocials(links: SocialLinks) {
  return SOCIAL_KEYS.filter((key) => links[key] && SHOWN.has(key) && SOCIAL[key]).map((key) => [key, links[key]!] as [string, string]);
}

export function SocialIcon({ name, className = "h-[18px] w-[18px]" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      {SOCIAL[name].path ? (
        <path d={SOCIAL[name].path} />
      ) : (
        <text x="12" y="16.5" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="Arial, sans-serif">
          {SOCIAL[name].text}
        </text>
      )}
    </svg>
  );
}
