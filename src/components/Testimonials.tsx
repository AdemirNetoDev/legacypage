import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rafael Andrade",
    role: "Empresário · São Paulo",
    text: "Atendimento impecável. Recebi exatamente o relógio que sonhava, com procedência comprovada. A Legacy Club entendeu meu estilo desde o primeiro contato.",
    initials: "RA",
  },
  {
    name: "Bruno Vasconcelos",
    role: "Advogado · Rio de Janeiro",
    text: "Já comprei três relógios pela Legacy Club. O nível de cuidado, embalagem e suporte é digno de boutique internacional. Recomendo de olhos fechados.",
    initials: "BV",
  },
  {
    name: "Diego Martins",
    role: "Investidor · Belo Horizonte",
    text: "Procurava um Patek raro e a Legacy Club encontrou em poucos dias. Transparência total no processo. É a nova referência para quem coleciona.",
    initials: "DM",
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 flex flex-col items-center text-center">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] uppercase tracking-[0.4em] text-gold">
              Depoimentos
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-4xl text-foreground sm:text-5xl">
            Quem usa, <span className="gold-gradient-text italic">recomenda.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col gap-6 p-8 luxury-card luxury-card-hover"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="flex-1 text-base leading-relaxed text-foreground/90">
                “{t.text}”
              </blockquote>
              <figcaption className="flex items-center gap-4 border-t border-border pt-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-onyx font-display text-gold">
                  {t.initials}
                </div>
                <div>
                  <div className="font-display text-base text-foreground">
                    {t.name}
                  </div>
                  <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {t.role}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
