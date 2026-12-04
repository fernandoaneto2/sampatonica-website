# Deploy — Vercel + domínio sampatonica.bar (GoDaddy)

## 1. Vercel
1. Vercel → **Add New Project** → importar este repositório (branch `main`).
2. Framework: detectado automaticamente (Nitro/TanStack Start). Build: `npm run build` (ou `bun run build`). Sem variáveis de ambiente obrigatórias.
3. A Vercel define `VERCEL=1` no build e o Nitro gera `.vercel/output` sozinho (`vite.config.ts` não foi alterado).

## 2. Domínio (GoDaddy → Vercel)
Em **Vercel → Project → Settings → Domains**, adicione `sampatonica.bar` e `www.sampatonica.bar` (defina `sampatonica.bar` como principal; `www` redireciona para ele). No **GoDaddy → DNS**, confirme os valores que a Vercel mostrar (normalmente):

| Tipo | Nome | Valor |
|---|---|---|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

Remova registros A/CNAME antigos de `@` e `www` que apontem para outro lugar. HTTPS é emitido automaticamente.

## 3. SEO pós-publicação
- Google Search Console → propriedade de domínio `sampatonica.bar` → enviar `https://sampatonica.bar/sitemap.xml`.
- Criar/validar o Perfil de Empresa no Google (Google Business Profile).
- Quando houver telefone, e-mail, endereço e Instagram reais, completar o JSON-LD em `src/routes/__root.tsx` (não foram inventados).
- Trocar `public/og-image.jpg` por uma foto real da Sampatonica (1200×630) quando disponível.
- Domínio canônico: `src/lib/seo.ts` (`SITE_URL`) e `public/sitemap.xml`.

## Formulário de proposta
Continua apenas validando localmente (como no Lovable). Destino de envio (e-mail/WhatsApp) fica para a próxima etapa — ver TODO em `src/components/site/proposal-form.tsx`.
