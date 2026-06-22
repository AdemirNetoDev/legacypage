import { Check } from "lucide-react";

const items = [
  "Curadoria especializada",
  "Modelos exclusivos",
  "Atendimento humanizado",
  "Compra segura",
  "Transparência total",
  "Relógios selecionados",
];

export function Differentials() {
  return (
    <section id="diferenciais" className="relative overflow-hidden border-y border-border bg-graphite/30 py-28">
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[120px]" />
      </div>
      <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
        <div className="mb-5 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-gold" />
          <span className="text-[11px] uppercase tracking-[0.4em] text-gold">
            Por que Legacy Club
          </span>
          <span className="h-px w-10 bg-gold" />
        </div>
        <h2 className="font-display text-4xl text-foreground sm:text-5xl">
          Por que escolher a <span className="gold-gradient-text italic">Legacy Club?</span>
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden bg-border sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item}
              className="flex items-center gap-4 bg-graphite p-7 text-left transition-colors hover:bg-onyx"
            >
              <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-gold/40">
                <Check className="h-5 w-5 text-gold" strokeWidth={2} />
              </div>
              <span className="font-display text-lg text-foreground">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
