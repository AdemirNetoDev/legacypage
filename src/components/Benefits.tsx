import { ShieldCheck, Award, MessageCircle, Truck } from "lucide-react";

const items = [
  {
    icon: Award,
    title: "Qualidade Premium",
    text: "Apenas relógios selecionados manualmente com padrão de excelência.",
  },
  {
    icon: ShieldCheck,
    title: "Garantia de Procedência",
    text: "Autenticidade verificada em cada peça da nossa curadoria.",
  },
  {
    icon: MessageCircle,
    title: "Atendimento Personalizado",
    text: "Consultoria humanizada para encontrar o relógio ideal para você.",
  },
  {
    icon: Truck,
    title: "Envio Seguro",
    text: "Entrega assegurada e rastreada para todo o Brasil.",
  },
];

export function Benefits() {
  return (
    <section className="relative border-y border-border bg-graphite/40 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm bg-border md:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group flex flex-col items-start gap-5 bg-graphite p-10 transition-colors hover:bg-onyx"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 transition-all group-hover:border-gold group-hover:shadow-[0_0_30px_-5px_var(--gold)]">
                <Icon className="h-6 w-6 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl text-foreground">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
