import { MessageCircle } from "lucide-react";
import { GENERAL_MESSAGE, whatsappUrl } from "@/lib/legacy";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl(GENERAL_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-onyx shadow-[0_8px_30px_-5px_var(--gold)] transition-transform hover:scale-110"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
