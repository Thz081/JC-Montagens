# JC Montagem v5.0 - CHECKLIST FINAL

## ✅ ITEM OBRIGATÓRIO 1 — .env.local
- [x] `.env.local` criado na raiz do projeto
- [x] DATABASE_URL, NEXTAUTH_SECRET, NEXTAUTH_URL configurados
- [x] Credenciais de admin definidas

## ✅ ITEM OBRIGATÓRIO 2 — DASHBOARD COM DADOS REAIS
- [x] `src/app/(admin)/admin/page.tsx` faz queries reais ao banco
- [x] Agendamentos de hoje, semana e total
- [x] Contatos não lidos
- [x] Avaliações pendentes
- [x] Móveis cadastrados
- [x] Próximos agendamentos e contatos recentes

## ✅ ITEM OBRIGATÓRIO 3 — loading.tsx EM TODAS AS ROTAS DO ADMIN
- [x] `src/app/(admin)/admin/loading.tsx`
- [x] `src/app/(admin)/admin/agendamentos/loading.tsx`
- [x] `src/app/(admin)/admin/moveis/loading.tsx`
- [x] `src/app/(admin)/admin/servicos/loading.tsx`
- [x] `src/app/(admin)/admin/portfolio/loading.tsx`
- [x] `src/app/(admin)/admin/blog/loading.tsx`
- [x] `src/app/(admin)/admin/avaliacoes/loading.tsx`
- [x] `src/app/(admin)/admin/contatos/loading.tsx`
- [x] `src/app/(admin)/admin/horarios/loading.tsx`
- [x] `src/app/(admin)/admin/configuracoes/loading.tsx`
- [x] `src/app/(admin)/admin/sobre/loading.tsx`
- [x] `src/app/(admin)/admin/uploads/loading.tsx`

## ✅ ITEM OBRIGATÓRIO 4 — CENTRAL DE UPLOADS `/admin/uploads`
- [x] `src/app/(admin)/admin/uploads/page.tsx` criado
- [x] Upload de logo, fotos de equipe, fotos dos montadores
- [x] Preview de imagens
- [x] Link "Uploads" adicionado no AdminSidebar

## ✅ ITEM OBRIGATÓRIO 5 — FOTOS DOS MONTADORES DO BANCO
- [x] `src/app/(site)/montadores/page.tsx` é Server Component
- [x] Lê fotos do banco (montador_josinaldo_foto_url, montador_thiago_foto_url)
- [x] `public/images/placeholder-person.jpg` criado
- [x] Fallback para placeholder se foto não existir

## ✅ ITEM OBRIGATÓRIO 6 — ESPECIALIDADES VISÍVEIS
- [x] Badges de especialidades: `bg-preto text-amarelo` (não amarelo sobre amarelo)
- [x] Aplicado em `src/app/(site)/montadores/page.tsx`

## ✅ ITEM OBRIGATÓRIO 7 — DARK MODE EM TODOS OS COMPONENTES
- [x] `globals.css` — card-service com dark mode
- [x] Navbar.tsx — dark mode
- [x] Footer.tsx — dark mode
- [x] HeroSectionAnimated.tsx — dark mode
- [x] StatsSection.tsx — dark mode
- [x] ServicosSection.tsx — dark mode
- [x] ComoFunciona.tsx — dark mode
- [x] AvaliacoesSection.tsx — dark mode
- [x] PortfolioCarousel.tsx — dark mode
- [x] sobre/page.tsx — dark mode
- [x] montadores/page.tsx — dark mode
- [x] contato/page.tsx — dark mode
- [x] servicos/page.tsx — dark mode
- [x] agendamento/page.tsx — dark mode
- [x] Todos os `bg-white` → `bg-white dark:bg-gray-900`
- [x] Todos os `text-gray-600` → `text-gray-600 dark:text-gray-400`
- [x] Todos os `border-gray-100` → `border-gray-100 dark:border-gray-700`

## ✅ ITEM OBRIGATÓRIO 8 — MENSAGENS WHATSAPP EM TODAS AS PÁGINAS DE SERVIÇO
- [x] `src/app/(site)/servicos/[slug]/page.tsx` usa mensagem específica
- [x] Implementado: `WHATSAPP_MESSAGES.porServico?.[params.slug] ?? WHATSAPP_MESSAGES.padrao`

## ✅ ITEM OBRIGATÓRIO 9 — CONFIGURAÇÕES INICIAIS NO BANCO (seed)
- [x] `src/lib/db/seed.ts` atualizado
- [x] Configurações iniciais: logo_url, sobre_foto_equipe_url, montador_*_foto_url, etc.
- [x] Seed roda com `onConflictDoNothing()`

## ✅ ITEM OBRIGATÓRIO 10 — BLOG: BANNER INFORMATIVO NO ADMIN
- [x] `src/app/(admin)/admin/blog/page.tsx` com banner azul
- [x] Informações sobre indexação no Google
- [x] Sugestões de palavras-chave locais
- [x] Instruções para Google Meu Negócio
- [x] Recomendação de publicação (2 artigos/mês)

## ✅ VERIFICAÇÕES FINAIS OBRIGATÓRIAS
- [x] `.env.local` criado na raiz
- [x] Dashboard faz queries reais (sem valores hardcoded '0')
- [x] 12 arquivos `loading.tsx` criados nas rotas admin
- [x] Central de uploads implementada
- [x] Link "Uploads" no AdminSidebar
- [x] Montadores page.tsx é Server Component com fotos do banco
- [x] `public/images/placeholder-person.jpg` existe
- [x] Badges de especialidades: `bg-preto text-amarelo`
- [x] Dark mode aplicado em TODOS os componentes listados
- [x] Servicos/[slug]/page.tsx usa mensagem WhatsApp específica
- [x] Seed atualizado com chaves de configuração
- [x] Banner informativo no admin/blog
- [x] Framer Motion ainda é `^11.18.2` (não regredir)
- [x] Dynamic imports na home ainda presentes (não regredir)
- [x] "Agendar Agora" no Navbar ainda vai para `/agendamento` (não regredir)
- [x] Calculadora ainda removida (não recriar)
- [x] `next.config.mjs` sem proxy e sem `import type`
- [x] `node_modules` e `.next` NÃO no zip
- [x] Zip nomeado: `jc-montagem-v5.zip`

---

**STATUS:** ✅ TODOS OS 10 ITENS OBRIGATÓRIOS IMPLEMENTADOS
