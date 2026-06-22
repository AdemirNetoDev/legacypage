import { Instagram, MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { GENERAL_MESSAGE, whatsappUrl } from "@/lib/legacy";

export function Footer() {
  return (
    <footer className="border-t border-border bg-onyx py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold">
                <span className="font-display text-lg text-gold">L</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-base tracking-[0.25em] text-foreground">
                  LEGACY
                </span>
                <span className="text-[10px] tracking-[0.4em] text-gold">CLUB</span>
              </div>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Relógios selecionados para homens que valorizam exclusividade,
              estilo e presença.
            </p>
          </div>

          <div>
            <h4 className="mb-5 text-[11px] uppercase tracking-[0.3em] text-gold">
              Navegação
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#" className="transition-colors hover:text-gold">Início</a></li>
              <li><a href="#colecao" className="transition-colors hover:text-gold">Relógios</a></li>
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">Instagram</a></li>
              <li><a href={whatsappUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-[11px] uppercase tracking-[0.3em] text-gold">
              Redes
            </h4>
            <div className="flex items-center gap-3">
              <a
                href={whatsappUrl(GENERAL_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Legacy Club"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition-all hover:bg-gold hover:text-onyx"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Legacy Club"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition-all hover:bg-gold hover:text-onyx"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="gold-divider mt-14" />
        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} Legacy Club. Todos os direitos reservados.</span>
          <Link to="/auth" className="transition-colors hover:text-gold">
            Área Restrita
          </Link>
        </div>
      </div>
    </footer>
  );
}
