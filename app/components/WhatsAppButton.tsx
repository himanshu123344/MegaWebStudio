import { MessageCircle } from "lucide-react";

export default function WhatsAppButton({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl shadow-black/40 hover:scale-105 transition"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
