import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { WatchCard, type Product } from "./WatchCard";

async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("id, nome, marca, descricao, preco, imagem, ativo")
    .eq("ativo", true)
    .order("ordem", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Product[];
}

export function Catalog() {
  const { data: products, isLoading } = useQuery({
    queryKey: ["products", "active"],
    queryFn: fetchProducts,
  });

  return (
    <section id="colecao" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 flex flex-col items-center text-center">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] uppercase tracking-[0.4em] text-gold">
              Coleção Atual
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-4xl text-foreground sm:text-5xl">
            Relógios <span className="gold-gradient-text italic">selecionados</span>
          </h2>
          <p className="mt-5 max-w-xl text-muted-foreground">
            Cada peça da nossa curadoria é escolhida pelo design, procedência e
            presença marcante no pulso.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/4] animate-pulse luxury-card"
                style={{ animationDelay: `${i * 50}ms` }}
              />
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <WatchCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">
            Em breve, novas peças na nossa coleção.
          </p>
        )}
      </div>
    </section>
  );
}
