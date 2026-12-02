import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919125142400"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message VEEPEE on WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-[color:var(--card)] border hairline text-[color:var(--ink-soft)] transition-colors hover:text-[color:var(--ink)]"
    >
      <MessageCircle className="h-5 w-5" />
    </a>
  );
}
