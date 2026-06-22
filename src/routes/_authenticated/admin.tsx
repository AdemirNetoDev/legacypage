import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Loader2, Plus, Pencil, Trash2, LogOut, X, Upload, ShieldCheck } from "lucide-react";
import { formatBRL } from "@/lib/legacy";
import { useResolvedImage } from "@/lib/watch-images";
import { claimFirstAdmin } from "@/lib/admin.functions";


export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [{ title: "Admin · Legacy Club" }],
  }),
  component: AdminPage,
});

interface ProductRow {
  id: string;
  nome: string;
  marca: string;
  descricao: string;
  preco: number;
  imagem: string;
  ativo: boolean;
  ordem: number;
}

async function fetchAll(): Promise<ProductRow[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("ordem", { ascending: true });
  if (error) throw error;
  return (data ?? []) as ProductRow[];
}

function AdminPage() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [editing, setEditing] = useState<ProductRow | null>(null);
  const [creating, setCreating] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [userEmail, setUserEmail] = useState<string>("");

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      setUserEmail(u.user?.email ?? "");
      if (!u.user) return;
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", u.user.id);
      const admin = (roles ?? []).some((r) => r.role === "admin");
      setIsAdmin(admin);
    })();
  }, []);

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "products"],
    queryFn: fetchAll,
    enabled: isAdmin === true,
  });

  async function logout() {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  }

  async function remove(id: string) {
    if (!confirm("Excluir este relógio?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Relógio excluído");
    qc.invalidateQueries({ queryKey: ["admin", "products"] });
    qc.invalidateQueries({ queryKey: ["products", "active"] });
  }

  async function toggleActive(p: ProductRow) {
    const { error } = await supabase
      .from("products")
      .update({ ativo: !p.ativo })
      .eq("id", p.id);
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["admin", "products"] });
    qc.invalidateQueries({ queryKey: ["products", "active"] });
  }

  if (isAdmin === null) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-gold" />
      </div>
    );
  }

  if (isAdmin === false) {
    return <NoAccess email={userEmail} onLogout={logout} onPromoted={() => setIsAdmin(true)} />;
  }


  return (
    <main className="min-h-screen bg-background pb-24">
      <header className="border-b border-border bg-graphite/50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold">
              <span className="font-display text-lg text-gold">L</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm tracking-[0.25em]">LEGACY</span>
              <span className="text-[10px] tracking-[0.4em] text-gold">ADMIN</span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-muted-foreground md:inline">
              {userEmail}
            </span>
            <button
              onClick={logout}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.2em] btn-outline-gold"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl">Catálogo de Relógios</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Gerencie os relógios exibidos na loja em tempo real.
            </p>
          </div>
          <button
            onClick={() => setCreating(true)}
            className="inline-flex items-center gap-2 px-5 py-3 btn-gold"
          >
            <Plus className="h-4 w-4" />
            Novo Relógio
          </button>
        </div>

        {isLoading ? (
          <div className="mt-10 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-gold" />
          </div>
        ) : (
          <div className="mt-8 overflow-hidden border border-border">
            <table className="w-full text-sm">
              <thead className="bg-graphite/60 text-left text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                <tr>
                  <th className="p-4">Foto</th>
                  <th className="p-4">Nome / Marca</th>
                  <th className="p-4">Preço</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {(data ?? []).map((p) => (
                  <AdminRow
                    key={p.id}
                    p={p}
                    onEdit={() => setEditing(p)}
                    onRemove={() => remove(p.id)}
                    onToggle={() => toggleActive(p)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {(editing || creating) && (
        <ProductDialog
          product={editing}
          onClose={() => {
            setEditing(null);
            setCreating(false);
          }}
          onSaved={() => {
            qc.invalidateQueries({ queryKey: ["admin", "products"] });
            qc.invalidateQueries({ queryKey: ["products", "active"] });
            setEditing(null);
            setCreating(false);
          }}
        />
      )}
    </main>
  );
}

function AdminRow({
  p,
  onEdit,
  onRemove,
  onToggle,
}: {
  p: ProductRow;
  onEdit: () => void;
  onRemove: () => void;
  onToggle: () => void;
}) {
  const src = useResolvedImage(p.imagem);
  return (
    <tr className="border-t border-border align-middle hover:bg-graphite/30">
      <td className="p-4">
        <img src={src} alt={p.nome} className="h-14 w-14 object-cover" />
      </td>
      <td className="p-4">
        <div className="font-display text-base">{p.nome}</div>
        <div className="text-xs uppercase tracking-[0.2em] text-gold">{p.marca}</div>
      </td>
      <td className="p-4 font-display text-gold">{formatBRL(p.preco)}</td>
      <td className="p-4">
        <button
          onClick={onToggle}
          className={`px-3 py-1 text-[10px] uppercase tracking-[0.2em] ${
            p.ativo
              ? "border border-gold text-gold"
              : "border border-muted-foreground/40 text-muted-foreground"
          }`}
        >
          {p.ativo ? "Ativo" : "Oculto"}
        </button>
      </td>
      <td className="p-4">
        <div className="flex justify-end gap-2">
          <button
            onClick={onEdit}
            className="flex h-9 w-9 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={onRemove}
            className="flex h-9 w-9 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </td>
    </tr>
  );
}

function ProductDialog({
  product,
  onClose,
  onSaved,
}: {
  product: ProductRow | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [nome, setNome] = useState(product?.nome ?? "");
  const [marca, setMarca] = useState(product?.marca ?? "");
  const [descricao, setDescricao] = useState(product?.descricao ?? "");
  const [preco, setPreco] = useState<string>(String(product?.preco ?? ""));
  const [imagem, setImagem] = useState(product?.imagem ?? "");
  const [ordem, setOrdem] = useState<string>(String(product?.ordem ?? 99));
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleUpload(file: File) {
    setUploading(true);
    try {
      const ext = file.name.split(".").pop() ?? "jpg";
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage
        .from("products")
        .upload(path, file, { upsert: false });
      if (error) throw error;
      setImagem(path);
      toast.success("Imagem enviada");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Falha no upload";
      toast.error(msg);
    } finally {
      setUploading(false);
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      nome: nome.trim(),
      marca: marca.trim(),
      descricao: descricao.trim(),
      preco: Number(preco) || 0,
      imagem: imagem.trim(),
      ordem: Number(ordem) || 0,
    };
    try {
      if (product) {
        const { error } = await supabase
          .from("products")
          .update(payload)
          .eq("id", product.id);
        if (error) throw error;
        toast.success("Relógio atualizado");
      } else {
        const { error } = await supabase.from("products").insert(payload);
        if (error) throw error;
        toast.success("Relógio adicionado");
      }
      onSaved();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erro ao salvar";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-onyx/80 px-4 py-10 backdrop-blur">
      <form
        onSubmit={save}
        className="relative w-full max-w-2xl luxury-card p-8"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-muted-foreground hover:text-gold"
          aria-label="Fechar"
        >
          <X className="h-5 w-5" />
        </button>
        <h2 className="font-display text-2xl">
          {product ? "Editar relógio" : "Novo relógio"}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Nome">
            <input value={nome} onChange={(e) => setNome(e.target.value)} required className={inputCls} />
          </Field>
          <Field label="Marca">
            <input value={marca} onChange={(e) => setMarca(e.target.value)} required className={inputCls} />
          </Field>
          <Field label="Preço (R$)">
            <input type="number" min="0" step="1" value={preco} onChange={(e) => setPreco(e.target.value)} required className={inputCls} />
          </Field>
          <Field label="Ordem de exibição">
            <input type="number" min="0" step="1" value={ordem} onChange={(e) => setOrdem(e.target.value)} className={inputCls} />
          </Field>
          <div className="md:col-span-2">
            <Field label="Descrição">
              <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} rows={3} className={inputCls} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Field label="Imagem (URL ou upload)">
              <div className="flex flex-col gap-3">
                <input
                  value={imagem}
                  onChange={(e) => setImagem(e.target.value)}
                  placeholder="https://... ou caminho enviado"
                  className={inputCls}
                />
                <label className="inline-flex w-fit cursor-pointer items-center gap-2 px-4 py-2 btn-outline-gold">
                  {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                  Enviar arquivo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleUpload(f);
                    }}
                  />
                </label>
              </div>
            </Field>
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-5 py-2.5 btn-outline-gold">
            Cancelar
          </button>
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 px-6 py-2.5 btn-gold disabled:opacity-60">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Salvar
          </button>
        </div>
      </form>
    </div>
  );
}

const inputCls =
  "w-full rounded-none border border-border bg-onyx px-4 py-2.5 text-sm text-foreground focus:border-gold focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

function NoAccess({
  email,
  onLogout,
  onPromoted,
}: {
  email: string;
  onLogout: () => void;
  onPromoted: () => void;
}) {
  const claim = useServerFn(claimFirstAdmin);
  const [loading, setLoading] = useState(false);

  async function handleClaim() {
    setLoading(true);
    try {
      const r = await claim();
      if (r.ok) {
        toast.success("Você é o administrador agora");
        onPromoted();
      } else {
        toast.error(r.reason ?? "Não foi possível promover");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erro inesperado";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md text-center luxury-card p-10">
        <ShieldCheck className="mx-auto h-10 w-10 text-gold" />
        <h1 className="mt-4 font-display text-2xl">Acesso restrito</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Sua conta <strong className="text-foreground">{email}</strong> ainda não é administradora.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          Se você é o primeiro a configurar a Legacy Club, clique abaixo para
          assumir o papel de administrador.
        </p>
        <button
          onClick={handleClaim}
          disabled={loading}
          className="mt-6 inline-flex items-center justify-center gap-2 px-6 py-2.5 btn-gold disabled:opacity-60"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Tornar-me Administrador
        </button>
        <button onClick={onLogout} className="mt-4 block w-full text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-gold">
          Sair
        </button>
      </div>
    </main>
  );
}
