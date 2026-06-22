import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

import w1 from "@/assets/watch-1.jpg";
import w2 from "@/assets/watch-2.jpg";
import w3 from "@/assets/watch-3.jpg";
import w4 from "@/assets/watch-4.jpg";
import w5 from "@/assets/watch-5.jpg";
import w6 from "@/assets/watch-6.jpg";
import w7 from "@/assets/watch-7.jpg";
import w8 from "@/assets/watch-8.jpg";

const seedMap: Record<string, string> = {
  "/src/assets/watch-1.jpg": w1,
  "/src/assets/watch-2.jpg": w2,
  "/src/assets/watch-3.jpg": w3,
  "/src/assets/watch-4.jpg": w4,
  "/src/assets/watch-5.jpg": w5,
  "/src/assets/watch-6.jpg": w6,
  "/src/assets/watch-7.jpg": w7,
  "/src/assets/watch-8.jpg": w8,
};

export const fallbackImage = w1;

/** Synchronously resolves seed/http URLs, returns null for storage paths (which need signing). */
function syncResolve(imagem: string): string | null {
  if (!imagem) return fallbackImage;
  if (seedMap[imagem]) return seedMap[imagem];
  if (imagem.startsWith("http") || imagem.startsWith("data:")) return imagem;
  return null;
}

const signedCache = new Map<string, string>();

export function useResolvedImage(imagem: string): string {
  const sync = syncResolve(imagem);
  const [url, setUrl] = useState<string>(sync ?? signedCache.get(imagem) ?? fallbackImage);

  useEffect(() => {
    const s = syncResolve(imagem);
    if (s) {
      setUrl(s);
      return;
    }
    if (signedCache.has(imagem)) {
      setUrl(signedCache.get(imagem)!);
      return;
    }
    let cancelled = false;
    supabase.storage
      .from("products")
      .createSignedUrl(imagem, 60 * 60 * 24 * 7)
      .then(({ data }) => {
        if (cancelled || !data?.signedUrl) return;
        signedCache.set(imagem, data.signedUrl);
        setUrl(data.signedUrl);
      });
    return () => {
      cancelled = true;
    };
  }, [imagem]);

  return url;
}
