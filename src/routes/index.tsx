import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Benefits } from "@/components/Benefits";
import { Catalog } from "@/components/Catalog";
import { Differentials } from "@/components/Differentials";
import { Testimonials } from "@/components/Testimonials";
import { InstagramFeed } from "@/components/InstagramFeed";
import { FAQ } from "@/components/FAQ";
import { CtaFinal } from "@/components/CtaFinal";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Legacy Club | Relógios Premium" },
      {
        name: "description",
        content:
          "Relógios selecionados para homens que valorizam exclusividade, estilo e presença. Curadoria premium com procedência verificada.",
      },
      { property: "og:title", content: "Legacy Club | Relógios Premium" },
      {
        property: "og:description",
        content:
          "Relógios selecionados para homens que valorizam exclusividade, estilo e presença.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Benefits />
      <Catalog />
      <Differentials />
      <Testimonials />
      <InstagramFeed />
      <FAQ />
      <CtaFinal />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
