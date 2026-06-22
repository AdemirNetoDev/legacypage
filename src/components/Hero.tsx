import heroWatch from "@/assets/hero-watch.jpg";
import { GENERAL_MESSAGE, whatsappUrl } from "@/lib/legacy";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src={heroWatch}
          alt="Relógio de luxo Legacy Club em close, detalhes em ouro"
          width={1920}
          height={1280}
          className="h-full w-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-onyx via-onyx/85 to-onyx/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-onyx via-transparent to-onyx/40" />
      </div>

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-24 pt-40 lg:px-10">
        <div className="max-w-2xl">
          <div className="mb-8 flex items-center gap-4 animate-fade-in-slow">
            <span className="h-px w-12 bg-gold" />
            <span className="text-[11px] uppercase tracking-[0.4em] text-gold">
              Curadoria de Alto Padrão
            </span>
          </div>

          <h1 className="animate-fade-up font-display text-5xl leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
            Seu tempo merece
            <span className="block gold-gradient-text italic">exclusividade.</span>
          </h1>

          <p
            className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            Relógios selecionados para homens que valorizam presença, estilo e legado.
            Peças autênticas com procedência verificada e atendimento sob medida.
          </p>

          <div
            className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center animate-fade-up"
            style={{ animationDelay: "400ms" }}
          >
            <a
              href="#colecao"
              className="inline-flex items-center justify-center px-9 py-4 btn-gold"
            >
              Ver Coleção
            </a>
            <a
              href={whatsappUrl(GENERAL_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-9 py-4 btn-outline-gold"
            >
              Falar no WhatsApp
            </a>
          </div>

          <div
            className="mt-16 flex items-center gap-8 text-xs uppercase tracking-[0.25em] text-muted-foreground animate-fade-up"
            style={{ animationDelay: "600ms" }}
          >
            <div>
              <span className="block font-display text-2xl text-gold">100%</span>
              Procedência
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <span className="block font-display text-2xl text-gold">+500</span>
              Clientes
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <span className="block font-display text-2xl text-gold">5★</span>
              Avaliação
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
