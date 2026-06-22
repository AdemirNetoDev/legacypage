# Deploy na Netlify — Legacy Club

Este projeto usa **TanStack Start (SSR)** + **Server Functions** + **Lovable Cloud (Supabase)**.
O build foi configurado com o preset `netlify` do Nitro: o Netlify cria automaticamente uma Function que serve o SSR e todas as Server Functions.

---

## 1. Suba o projeto no GitHub (ou arraste a pasta na Netlify)

Opção A — Git: crie um repositório e faça push.
Opção B — Drag & drop: na Netlify, **Sites → Add new site → Deploy manually** e arraste a pasta do projeto (não a `dist`).

## 2. Configurações de Build na Netlify

Já estão no `netlify.toml`, mas confira:

- **Build command:** `npm run build`
- **Publish directory:** `dist/client`
- **Node version:** 20

## 3. Variáveis de Ambiente (OBRIGATÓRIO)

Em **Site settings → Environment variables**, adicione:

| Nome | Valor |
|---|---|
| `VITE_SUPABASE_URL` | `https://npruiqrjplhgdchagikv.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | (copie do `.env` do projeto) |
| `VITE_SUPABASE_PROJECT_ID` | `npruiqrjplhgdchagikv` |
| `SUPABASE_URL` | `https://npruiqrjplhgdchagikv.supabase.co` |
| `SUPABASE_PUBLISHABLE_KEY` | (mesmo valor da publishable acima) |

> ⚠️ **Atenção sobre o painel admin:**
> A função “Tornar-me Administrador” precisa do `SUPABASE_SERVICE_ROLE_KEY`, que **não é exposto pelo Lovable Cloud**. Hospedando fora da Lovable, a opção mais segura é:
>
> 1. Acessar a área `/admin` **pela URL Lovable** (preview/publicado pela Lovable) **uma única vez** e clicar em "Tornar-me Administrador".
> 2. Pronto — sua conta vira admin no banco, e na URL da Netlify você já consegue logar e gerenciar produtos normalmente (login, CRUD de relógios, upload de imagem etc. usam apenas a publishable key + RLS).

## 4. Deploy

Clique em **Deploy site**. Em ~1–2 minutos seu site estará no ar em `seu-site.netlify.app`.

## 5. Domínio próprio

**Site settings → Domain management → Add custom domain** e siga as instruções de DNS.

---

## O que está incluído no projeto

- Landing premium da Legacy Club (Hero, Catálogo, Benefícios, FAQ, CTA, WhatsApp flutuante)
- Catálogo dinâmico vindo do Lovable Cloud
- Painel admin completo em `/admin` (login em `/auth`)
- WhatsApp: **5522998890434**
- 8 relógios placeholder já cadastrados (você edita/remove pelo admin)
