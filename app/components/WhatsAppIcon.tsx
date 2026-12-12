/** WhatsApp brand glyph (inherits text colour via currentColor). The long path lives in one file instead of being repeated in every page. */
export default function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string; "aria-hidden"?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden focusable="false">
      <use href="/icons/whatsapp.svg#i" />
    </svg>
  );
}
