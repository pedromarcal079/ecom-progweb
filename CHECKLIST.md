# Checklist do trabalho (baseado no código)

## Receitas 13 a 21
- [x] **Receita 13 (componentes/JSX/props)** — `app/components/CardProduto.js`, `app/components/Cabecalho.js`, `app/components/Rodape.js`, `app/(loja)/layout.js`.
- [x] **Receita 14 (estado/eventos/formulários client)** — `app/login/page.js`, `app/cadastro/page.js`, `app/(loja)/perfil/FormPerfil.js`, `app/(loja)/perfil/ExcluirConta.js`, `app/admin/produtos/FormProduto.js`, `app/admin/produtos/BotaoExcluir.js`.
- [x] **Receita 15 (useEffect no cliente)** — `app/components/Cabecalho.js` (`getUser`, `onAuthStateChange`).
- [x] **Receita 16 (rotas App Router/Link/rota dinâmica/grupo)** — `app/page.js`, `app/(loja)/home/page.js`, `app/(loja)/produto/[id]/page.js`, `app/admin/produtos/[id]/page.js`, `app/components/CardProduto.js`.
- [x] **Receita 17 (busca de dados no servidor/searchParams)** — `app/(loja)/home/page.js`, `app/(loja)/perfil/page.js`, `app/admin/produtos/page.js`, `app/admin/produtos/novo/page.js`, `app/admin/produtos/[id]/page.js`.
- [x] **Receita 18 (metadata/loading/not-found/error)** — `app/layout.js`, `app/(loja)/layout.js`, `app/admin/layout.js`, `app/login/layout.js`, `app/cadastro/layout.js`, `app/(loja)/produto/[id]/page.js`, `app/not-found.js`, `app/error.js`, `app/(loja)/home/loading.js`, `app/(loja)/produto/[id]/loading.js`, `app/admin/produtos/loading.js`.
- [x] **Receita 19 (API própria / route.js)** — **Não usada** (decisão do grupo: usar Server Actions).
- [x] **Receita 20 (Server Actions)** — `app/serverActions/usuarioActions.js`, `app/serverActions/perfilActions.js`, `app/serverActions/produtoActions.js`.
- [x] **Receita 21 (SSG/revalidate/proteção de rotas)** — `app/(loja)/produto/[id]/page.js` (`generateStaticParams`), `lib/supabase/publico.js`, `app/serverActions/produtoActions.js` (`revalidatePath`), `proxy.js`.

## Regras do projeto
- [x] **Banco Supabase** — `lib/supabase/client.js`, `lib/supabase/server.js`, `lib/supabase/publico.js`; uso de Auth/DB/Storage/RPC nas actions e páginas.
- [x] **Server Actions sem API própria** — pasta `app/serverActions/`; não há `route.js`.
- [x] **CRUD** — Produtos: `app/admin/produtos/*` + `app/serverActions/produtoActions.js`. Usuários: cadastro (`app/cadastro/page.js`, `usuarioActions.js`), leitura/edição perfil (`app/(loja)/perfil/*`, `perfilActions.js`), exclusão lógica (`excluirConta`).
- [x] **Autenticação** — `app/serverActions/usuarioActions.js` (`cadastroUsuario`, `loginUsuario`, `logoutUsuario`), `app/login/page.js`, `app/cadastro/page.js`.
- [x] **Páginas restritas** — `proxy.js` protege `/perfil` e `/admin/:path*`; actions admin checam `eh_admin()` (`app/serverActions/produtoActions.js`).

## Observações de segurança (relato)
- [x] Toda action de admin de produto checa `supabase.rpc("eh_admin")` antes de criar/editar/excluir (`app/serverActions/produtoActions.js`).
- [x] Não há `service_role` no código. Chaves sensíveis não estão hardcoded; o código usa apenas `process.env.NEXT_PUBLIC_SUPABASE_URL` e `process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- [x] `.gitignore` ignora `.env*.local` e `.env`.
- [x] SQL manual do projeto fica em `supabase/ajustes-seguranca.sql` (não executado pelo app).
