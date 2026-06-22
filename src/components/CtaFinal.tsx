import { MessageCircle } from "lucide-react";
import { GENERAL_MESSAGE, whatsappUrl } from "@/lib/legacy";

export function CtaFinal() {
  return (
    <section className="relative overflow-hidden border-y border-gold/30 bg-gradient-to-br from-onyx via-graphite to-onyx py-32">
      <div className="absolute inset-0 -z-10 opacity-40">
        <div className="absolute -left-20 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-gold/15 blur-[100px]" />
        <div className="absolute -right-20 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-gold/15 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
        <div className="mb-6 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-gold" />
          <span className="text-[11px] uppercase tracking-[0.4em] text-gold">
            Sua próxima peça
          </span>
          <span className="h-px w-12 bg-gold" />
        </div>
        <h2 className="font-display text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
          Encontre o relógio que representa
          <span className="block gold-gradient-text italic">o seu legado.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
          Fale agora com nossa equipe e receba uma curadoria personalizada para o seu estilo.
        </p>
        <div className="mt-12">
          <a
            href={whatsappUrl(GENERAL_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-12 py-5 text-base btn-gold"
          >
            <MessageCircle className="h-5 w-5" />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
