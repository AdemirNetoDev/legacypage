import { useResolvedImage } from "@/lib/watch-images";
import { formatBRL, productMessage, whatsappUrl } from "@/lib/legacy";
import { MessageCircle } from "lucide-react";

export interface Product {
  id: string;
  nome: string;
  marca: string;
  descricao: string;
  preco: number;
  imagem: string;
  ativo: boolean;
}

export function WatchCard({ product }: { product: Product }) {
  const src = useResolvedImage(product.imagem);
  const href = whatsappUrl(productMessage(`${product.marca} ${product.nome}`));

  return (
    <article className="group relative flex flex-col luxury-card luxury-card-hover">
      <div className="relative aspect-square overflow-hidden bg-onyx">
        <img
          src={src}
          alt={`${product.marca} ${product.nome}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-onyx/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute left-4 top-4 border border-gold/60 bg-onyx/70 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-gold backdrop-blur">
          {product.marca}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-xl leading-tight text-foreground">
          {product.nome}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {product.descricao}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              A partir de
            </span>
            <span className="font-display text-2xl text-gold">
              {formatBRL(product.preco)}
            </span>
          </div>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 btn-outline-gold"
          aria-label={`Tenho interesse no ${product.marca} ${product.nome}`}
        >
          <MessageCircle className="h-4 w-4" />
          Tenho Interesse
        </a>
      </div>
    </article>
  );
}
