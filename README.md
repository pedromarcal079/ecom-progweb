# Minha Loja (e-commerce de loja única)

## Primeiro prompt usado na criação do projeto
Devo fazer um projeto de Programação Web com javascript e react(next.js). e a ideia do meu grupo é fazer um e-commerce, mas que não seja um marketplace, um e-commerce de uma loja só, com os produtos apenas daquela loja.
A regras/diretrizes do meu projeto são:

Usar assuntos da receita 13 a 21(as receitas são os assuntos aprendidos em sala)
Usar banco de dados(Queremos SupaBase)
Fazer nossa própria API ou usar ServerAction. (não sabemos qual usar)
Implementar ao meNos uma operação CRUD
Implementar autenticação
Implementar ao menos 1 página/funcionalidade Restrita

Segundo essas regras quero que você diga o que devemos fazer, e que tipo de escolhas fazer.

## 1. Visão geral
Este projeto é um e-commerce de loja única feito para a disciplina de Programação Web. A ideia é simples: a vitrine mostra os produtos da loja e só o administrador cadastra/edita/exclui produtos pelo painel.

**O que o sistema faz hoje**
- Cadastro de conta, login e logout.
- Perfil do usuário: ver dados, editar nome e excluir a conta (exclusão lógica).
- Painel administrativo para CRUD de produtos (criar, listar, editar e excluir), com upload de foto.
- Vitrine de produtos com busca por nome.
- Página de detalhes do produto.

**Fora do escopo (decisão do grupo)**
- Carrinho, checkout e pedidos **não foram implementados**.
- As tabelas `pedidos` e `itens_pedido` podem existir no banco, mas **não são usadas** pelo código deste projeto.

## 2. Tecnologias e versões
- **Next.js** 16.4.6 (App Router)
- **React** 19.3.1 / **React DOM** 19.3.1
- **JavaScript** (sem TypeScript)
- **Supabase**: `@supabase/supabase-js` (^2.119.2) e `@supabase/ssr` (^0.12.7)
- **Tailwind CSS** v4 (^4.3.5) com `@tailwindcss/postcss` e `postcss`
- Node.js/npm (para instalar e rodar os scripts do projeto)

## 3. Funcionalidades
- **Cadastro** (`/cadastro`): cria conta com nome, e-mail e senha (`cadastroUsuario`).
- **Login** (`/login`): autentica com e-mail/senha (`loginUsuario`); bloqueia conta desativada (`perfis.ativo = false`) e redireciona admin para `/admin/produtos`.
- **Logout**: botão “Sair” no cabeçalho da loja e no painel admin (`logoutUsuario`).
- **Perfil** (`/perfil`): mostra nome/e-mail/data de criação, permite editar o nome (`editarPerfil`) e excluir a conta com exclusão lógica (`excluirConta` chama a RPC `desativar_minha_conta`).
- **CRUD de produtos (admin)** (`/admin/produtos`): listar, criar (`/admin/produtos/novo`), editar (`/admin/produtos/[id]`) e excluir produtos. O formulário envia foto (JPEG/PNG/WebP, até 1 MB) para o bucket `produtos`.
- **Vitrine** (`/home`): lista produtos e permite busca por nome (`?busca=` com `ilike`).
- **Página do produto** (`/produto/[id]`): mostra foto, nome, categoria, preço, descrição e disponibilidade.

## 4. Como rodar
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Crie o arquivo `.env.local` na raiz do projeto com os nomes destas variáveis (sem valores neste README):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
3. Rode em desenvolvimento:
   ```bash
   npm run dev
   ```
4. Para testar o build de produção (importante para ver o SSG de verdade):
   ```bash
   npm run build
   npm run start
   ```

## 5. Banco de dados
> Observação: os detalhes abaixo foram conferidos pelo uso no código. No repositório existe apenas `supabase/ajustes-seguranca.sql` (REVOKE de permissões em `perfis`); o schema/políticas/funções/gatilhos devem estar configurados no Supabase.

### Tabelas e colunas principais (usadas no código)
- **`perfis`**: `id`, `nome`, `is_admin`, `ativo` (lidos/atualizados pelo app). O `id` é comparado com o id do usuário autenticado (`user.id`).
- **`produtos`**: `id`, `nome`, `descricao`, `preco`, `estoque`, `categoria_id`, `imagem_url`.
- **`categorias`**: `id`, `nome` (usada para listar/selecionar categoria no formulário de produto e exibir nome da categoria na página do produto).
- **`pedidos` / `itens_pedido`**: existem no contexto do banco/enunciado, mas **não são usadas** pelo código.

### RLS (Row Level Security)
- O projeto foi planejado com segurança em 3 camadas (proxy, checagem nas actions e RLS no banco).
- O código assume RLS/políticas no Supabase (por exemplo, leitura pública de produtos para a vitrine e restrições administrativas). As políticas em si não estão versionadas neste repositório.

### Gatilho que cria o perfil
- O cadastro usa `supabase.auth.signUp(...)` e envia `options.data.nome`. O gatilho de criação automática do perfil no banco é esperado pela aplicação, mas o SQL do gatilho **não está neste repositório**.

### Função `eh_admin()`
- Usada nas Server Actions de produto (`produtoActions.js`) para confirmar se o usuário é admin antes de criar/editar/excluir.
- Também o app consulta `perfis.is_admin` em pontos de interface/proxy.

### Bucket de imagens `produtos`
- O upload de imagens usa o bucket `produtos` no Supabase Storage (`enviarImagem` em `app/serverActions/produtoActions.js`).
- Tipos aceitos no código: JPEG, PNG e WebP; tamanho máximo: 1 MB.

### Como virar admin
No SQL Editor do Supabase (execute manualmente), atualize o perfil do usuário desejado:
```sql
update public.perfis
set is_admin = true
where id = 'ID_DO_USUARIO_AQUI';
```

## 6. Estrutura de pastas
```text
app/
  (loja)/                         # Grupo de rotas da loja (URLs não mudam)
    layout.js                     # Layout da loja (cabeçalho/rodapé); sem cookies no servidor
    home/
      page.js                     # Vitrine: lista produtos e busca por nome
      loading.js                  # Esqueleto de carregamento da vitrine
    produto/[id]/
      page.js                     # Página do produto (SSG + generateMetadata)
      loading.js                  # Esqueleto de carregamento do produto
    perfil/
      page.js                     # Página de perfil (Server Component, exige login)
      FormPerfil.js               # Formulário client para editar nome
      ExcluirConta.js             # Botão client para exclusão lógica da conta
  admin/
    layout.js                     # Layout do painel admin (menu + Sair)
    produtos/
      page.js                     # Lista de produtos (admin)
      loading.js                  # Esqueleto da listagem admin
      novo/page.js                # Página de cadastro de produto
      [id]/page.js                # Página de edição de produto
      FormProduto.js              # Formulário client de criar/editar produto
      BotaoExcluir.js             # Botão client para excluir produto
  cadastro/
    layout.js                     # Metadata da página de cadastro
    page.js                       # Formulário de cadastro (client)
  login/
    layout.js                     # Metadata da página de login
    page.js                       # Formulário de login (client)
  components/
    Cabecalho.js                  # Cabeçalho client (auth no navegador)
    Rodape.js                     # Rodapé server component
    CardProduto.js                # Card de produto (link para detalhes)
  serverActions/
    usuarioActions.js             # Actions de cadastro/login/logout
    perfilActions.js              # Actions de editar perfil e excluir conta
    produtoActions.js             # Actions de CRUD de produto + upload de imagem
  error.js                        # Erro global (client, botão "Tentar de novo")
  not-found.js                    # Página 404 amigável
  globals.css                     # Import do Tailwind CSS
  layout.js                       # Layout raiz (HTML/body + metadata padrão)
  page.js                         # Rota "/" redireciona para /admin/produtos ou /home

lib/supabase/
  client.js                       # Cliente Supabase para navegador
  server.js                       # Cliente Supabase no servidor (cookies)
  publico.js                      # Cliente Supabase público (sem cookies, usado no SSG)

proxy.js                          # Proteção de rotas (/admin e /perfil)
supabase/
  ajustes-seguranca.sql           # REVOKEs de segurança para a tabela perfis (não executar aqui)
```

## 7. Decisões técnicas
- **Server Actions em vez de API própria**: o projeto usa actions em `app/serverActions/` (regra do trabalho/professor). Não há `route.js` de API própria.
- **Segurança em 3 camadas**:
  1. `proxy.js` protege rotas (`/admin` e `/perfil`), valida usuário logado e consulta `perfis.is_admin` e `perfis.ativo`.
  2. As Server Actions validam dados e, no admin, checam `supabase.rpc("eh_admin")` antes de alterar produtos.
  3. RLS no banco Supabase (políticas no Supabase; não versionadas neste repo).
- **SSG em `/produto/[id]`**: a página usa `generateStaticParams`, `generateMetadata` e `createPublicClient()` de `lib/supabase/publico.js` (sem cookies). O layout da loja também não lê cookies/usuário no servidor, para não quebrar o SSG.
- **Exclusão lógica de conta**: a conta não é apagada do Auth; a action chama `supabase.rpc("desativar_minha_conta")`, faz `signOut()` e o login/proxy/perfil tratam `ativo = false`.
- **Cabeçalho como Client Component**: o cabeçalho precisa saber se há usuário logado e se é admin no navegador (sem cookies no layout server da loja). Ele usa `@supabase/ssr` no cliente (`lib/supabase/client.js`), `getUser()` e `onAuthStateChange`.

## 8. Como as receitas 13 a 21 foram cobertas
> Observação: a numeração abaixo segue as receitas 13–21 pedidas no trabalho. A descrição do “assunto” foi escrita com base no que aparece no código.

### Receita 13
- **Assunto:** Componentes React / JSX / composição de interface.
- **Arquivos:** `app/components/CardProduto.js`, `app/components/Rodape.js`, `app/components/Cabecalho.js`, `app/(loja)/layout.js`, `app/layout.js`.
- **Como foi usada:** a interface foi dividida em componentes reutilizáveis. `CardProduto` recebe a prop `produto` e renderiza nome, preço, imagem/placeholder e selo de esgotado.

### Receita 14
- **Assunto:** Estado, eventos e formulários em Client Components.
- **Arquivos:** `app/login/page.js`, `app/cadastro/page.js`, `app/(loja)/perfil/FormPerfil.js`, `app/(loja)/perfil/ExcluirConta.js`, `app/admin/produtos/FormProduto.js`, `app/admin/produtos/BotaoExcluir.js`.
- **Como foi usada:** `useState` controla loading/erro/resultado; `onSubmit` usa `event.preventDefault()` e `new FormData(event.target)`; botões são desabilitados durante envio (`disabled={isLoading/is_loading}`).

### Receita 15
- **Assunto:** Efeitos no cliente (`useEffect`) e integração com estado de autenticação no navegador.
- **Arquivos:** `app/components/Cabecalho.js`.
- **Como foi usada:** `useEffect` carrega o usuário com `supabase.auth.getUser()`, consulta `perfis.is_admin` e escuta mudanças com `supabase.auth.onAuthStateChange`. Também faz cleanup da inscrição.

### Receita 16
- **Assunto:** Rotas no App Router (rotas, grupo de rotas, rota dinâmica, links e navegação).
- **Arquivos:** `app/page.js`, `app/(loja)/home/page.js`, `app/(loja)/produto/[id]/page.js`, `app/admin/produtos/[id]/page.js`, `app/components/CardProduto.js`, `app/components/Cabecalho.js`.
- **Como foi usada:** o projeto usa App Router; grupo `(loja)` organiza páginas sem alterar URL; `[id]` cria rota dinâmica; `Link` navega entre páginas; `useRouter` faz `push/refresh` após ações.

### Receita 17
- **Assunto:** Busca de dados no servidor (Server Components) e parâmetros de busca.
- **Arquivos:** `app/(loja)/home/page.js`, `app/(loja)/produto/[id]/page.js`, `app/admin/produtos/page.js`, `app/admin/produtos/novo/page.js`, `app/admin/produtos/[id]/page.js`, `app/(loja)/perfil/page.js`.
- **Como foi usada:** páginas async consultam o Supabase no servidor (`select`, `order`, `eq`, `single`). A home usa `await searchParams` e filtro `ilike("nome", ...)` para busca.

### Receita 18
- **Assunto:** Metadata, loading e tratamento de página não encontrada/erro.
- **Arquivos:** `app/layout.js`, `app/(loja)/layout.js`, `app/(loja)/home/page.js`, `app/(loja)/perfil/page.js`, `app/admin/layout.js`, `app/admin/produtos/page.js`, `app/admin/produtos/novo/page.js`, `app/admin/produtos/[id]/page.js`, `app/login/layout.js`, `app/cadastro/layout.js`, `app/(loja)/produto/[id]/page.js` (`generateMetadata`), `app/not-found.js`, `app/error.js`, `app/(loja)/home/loading.js`, `app/(loja)/produto/[id]/loading.js`, `app/admin/produtos/loading.js`.
- **Como foi usada:** páginas/layouts exportam `metadata`; a página do produto gera título/descrição com `generateMetadata` usando `lib/supabase/publico.js`; rotas com dados têm `loading.js`; há `not-found.js` e `error.js`.

### Receita 19
- **Assunto:** API própria (Route Handlers / `route.js`).
- **Arquivos:** nenhum.
- **Como foi usada:** **não usada**. O grupo escolheu Server Actions (receita 20), conforme regra do trabalho.

### Receita 20
- **Assunto:** Server Actions (mutações no servidor sem API própria).
- **Arquivos:** `app/serverActions/usuarioActions.js`, `app/serverActions/perfilActions.js`, `app/serverActions/produtoActions.js`, `app/admin/layout.js`, `app/components/Cabecalho.js`, formulários client.
- **Como foi usada:** actions com `"use server"` validam dados, chamam Supabase e retornam `{ ok: true }` ou `{ error: "..." }`. Também usam `revalidatePath(...)` e `redirect(...)` quando apropriado.

### Receita 21
- **Assunto:** Renderização/otimização no Next (SSG) e proteção de rotas.
- **Arquivos:** `app/(loja)/produto/[id]/page.js`, `lib/supabase/publico.js`, `proxy.js`, `app/serverActions/produtoActions.js`.
- **Como foi usada:** `/produto/[id]` usa `generateStaticParams` e cliente público sem cookies para manter SSG (`●` no build). `proxy.js` protege `/admin` e `/perfil` e valida login/admin/ativo. Após mutações de produto, as actions chamam `revalidatePath`.

## 9. Como as regras do trabalho foram cumpridas
- **Uso das receitas 13 a 21:** ver seção 8 (receita 19 declarada como não usada por escolha de Server Actions).
- **Banco Supabase:** uso de Auth, tabela `perfis`, tabela `produtos`, tabela `categorias`, Storage (bucket `produtos`) e RPCs (`eh_admin`, `desativar_minha_conta`) no código.
- **Server Actions (sem API própria):** actions em `app/serverActions/`; não há handlers `route.js`.
- **CRUD:** produtos têm criar/listar/editar/excluir no admin; usuários têm cadastro (criar conta), leitura/edição no perfil e exclusão lógica da conta.
- **Autenticação:** cadastro/login/logout com Supabase Auth.
- **Páginas restritas:** `/perfil` exige usuário logado; `/admin/*` exige usuário logado e admin (verificação no `proxy.js` e nas actions de produto).

## 10. Como testar (roteiro curto)
1. **Cadastro:** acesse `/cadastro`, crie uma conta e confirme o redirecionamento.
2. **Login:** acesse `/login`, entre com a conta criada; usuário comum vai para `/home`, admin vai para `/admin/produtos`.
3. **Perfil:** acesse `/perfil`, confira os dados, altere o nome e salve; teste o botão de excluir conta (exclusão lógica).
4. **Painel admin (admin):** acesse `/admin/produtos`, crie um produto (com foto), edite e exclua. Confirme que a lista atualiza.
5. **Vitrine:** acesse `/home`, use a busca por nome e abra um produto em `/produto/[id]`.
6. **SSG (produção):** rode `npm run build` e `npm run start`; abra um produto, edite esse produto no admin e veja a atualização da página `/produto/[id]` após a revalidação.

## 11. Integrantes
-  HENDERSON EMANUEL BERNARDO DE MEDEIROS - 20250031156 
-  PEDRO WILLIAM AZEVÊDO MARÇAL DE ARAUJO - 20250033393 
