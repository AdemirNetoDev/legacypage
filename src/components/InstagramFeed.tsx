import { Instagram as IGIcon } from "lucide-react";
import w1 from "@/assets/watch-1.jpg";
import w2 from "@/assets/watch-2.jpg";
import w3 from "@/assets/watch-3.jpg";
import w4 from "@/assets/watch-4.jpg";
import w5 from "@/assets/watch-5.jpg";
import w6 from "@/assets/watch-6.jpg";

const posts = [w1, w2, w3, w4, w5, w6];

export function InstagramFeed() {
  return (
    <section className="border-y border-border bg-graphite/30 py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] uppercase tracking-[0.4em] text-gold">
              @legacyclub
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-4xl text-foreground sm:text-5xl">
            Acompanhe a <span className="gold-gradient-text italic">Legacy Club</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {posts.map((src, i) => (
            <a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden border border-border"
            >
              <img
                src={src}
                alt="Publicação Legacy Club"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-onyx/60 opacity-0 transition-opacity group-hover:opacity-100">
                <IGIcon className="h-8 w-8 text-gold" strokeWidth={1.5} />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 btn-outline-gold"
          >
            <IGIcon className="h-4 w-4" />
            Ver Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
