import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Os relógios possuem garantia?",
    a: "Sim. Todos os relógios da Legacy Club acompanham garantia de procedência e funcionamento. Os detalhes específicos variam conforme o modelo — informamos no momento da compra.",
  },
  {
    q: "Vocês enviam para todo Brasil?",
    a: "Sim. Realizamos envios seguros e rastreados para todo o território nacional, com seguro total e entrega em mãos quando solicitado.",
  },
  {
    q: "Como funciona o pagamento?",
    a: "Trabalhamos com PIX, transferência bancária e cartão de crédito. Cada compra é tratada de forma personalizada via nosso atendimento no WhatsApp.",
  },
  {
    q: "Posso parcelar?",
    a: "Sim. Oferecemos opções de parcelamento no cartão de crédito. Condições especiais são apresentadas conforme o relógio escolhido.",
  },
  {
    q: "Como recebo mais fotos do produto?",
    a: "Basta clicar em ‘Tenho Interesse’ no relógio desejado. Nossa equipe envia fotos detalhadas, vídeos e informações adicionais via WhatsApp em poucos minutos.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] uppercase tracking-[0.4em] text-gold">
              Perguntas Frequentes
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-4xl text-foreground sm:text-5xl">
            Dúvidas <span className="gold-gradient-text italic">comuns</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border-b border-border"
            >
              <AccordionTrigger className="py-6 text-left font-display text-lg text-foreground hover:text-gold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
