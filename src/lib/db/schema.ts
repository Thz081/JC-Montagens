import {
  pgTable, serial, text, integer, boolean, timestamp,
  decimal, date, time, pgEnum, varchar, jsonb
} from 'drizzle-orm/pg-core'

// ── Enums ──────────────────────────────────────────────────────────────────

export const categoriaMovelEnum = pgEnum('categoria_movel', [
  'quarto', 'sala', 'cozinha', 'escritorio', 'banheiro',
  'area_varanda', 'infantil', 'outro'
])

export const statusAgendamentoEnum = pgEnum('status_agendamento', [
  'pendente', 'confirmado', 'em_andamento', 'concluido', 'cancelado'
])

export const tipoServicoEnum = pgEnum('tipo_servico', [
  'montagem', 'desmontagem', 'montagem_desmontagem', 'conserto',
  'regulagem', 'instalacao', 'outro'
])

// ── Usuários admin ──────────────────────────────────────────────────────────

export const admins = pgTable('admins', {
  id: serial('id').primaryKey(),
  nome: varchar('nome', { length: 100 }).notNull(),
  email: varchar('email', { length: 150 }).notNull().unique(),
  senhaHash: text('senha_hash').notNull(),
  ativo: boolean('ativo').default(true),
  criadoEm: timestamp('criado_em').defaultNow(),
})

// ── Catálogo de móveis ──────────────────────────────────────────────────────

export const moveis = pgTable('moveis', {
  id: serial('id').primaryKey(),
  nome: varchar('nome', { length: 200 }).notNull(),
  slug: varchar('slug', { length: 220 }).notNull().unique(),
  categoria: categoriaMovelEnum('categoria').notNull(),
  descricao: text('descricao'),
  marcaFabricante: varchar('marca_fabricante', { length: 100 }),
  alturaEstimadaCm: integer('altura_estimada_cm'),
  larguraEstimadaCm: integer('largura_estimada_cm'),
  profundidadeEstimadaCm: integer('profundidade_estimada_cm'),
  // Montagem
  tempoMontagemMin: integer('tempo_montagem_min').notNull(),
  precoMontagemDe: decimal('preco_montagem_de', { precision: 10, scale: 2 }).notNull(),
  precoMontagemAte: decimal('preco_montagem_ate', { precision: 10, scale: 2 }),
  // Desmontagem
  tempoDesmontageemMin: integer('tempo_desmontagem_min'),
  precoDesmontageemDe: decimal('preco_desmontagem_de', { precision: 10, scale: 2 }),
  precoDesmontageemAte: decimal('preco_desmontagem_ate', { precision: 10, scale: 2 }),
  // Controle
  ativo: boolean('ativo').default(true),
  destaque: boolean('destaque').default(false),
  observacoes: text('observacoes'),
  fotoUrl: text('foto_url'),
  criadoEm: timestamp('criado_em').defaultNow(),
  atualizadoEm: timestamp('atualizado_em').defaultNow(),
})

// ── Serviços avulsos ────────────────────────────────────────────────────────

export const servicos = pgTable('servicos', {
  id: serial('id').primaryKey(),
  nome: varchar('nome', { length: 200 }).notNull(),
  slug: varchar('slug', { length: 220 }).notNull().unique(),
  descricao: text('descricao'),
  descricaoLonga: text('descricao_longa'),
  tipo: tipoServicoEnum('tipo').notNull(),
  tempoEstimadoMin: integer('tempo_estimado_min'),
  precoDe: decimal('preco_de', { precision: 10, scale: 2 }),
  precoAte: decimal('preco_ate', { precision: 10, scale: 2 }),
  inclDeslocamento: boolean('incl_deslocamento').default(false),
  ativo: boolean('ativo').default(true),
  destaque: boolean('destaque').default(false),
  iconUrl: text('icon_url'),
  palavrasChave: text('palavras_chave'),
  criadoEm: timestamp('criado_em').defaultNow(),
  atualizadoEm: timestamp('atualizado_em').defaultNow(),
})

// ── Portfólio ───────────────────────────────────────────────────────────────

export const portfolio = pgTable('portfolio', {
  id: serial('id').primaryKey(),
  titulo: varchar('titulo', { length: 200 }).notNull(),
  slug: varchar('slug', { length: 220 }).notNull().unique(),
  descricao: text('descricao'),
  categoria: categoriaMovelEnum('categoria'),
  clienteCidade: varchar('cliente_cidade', { length: 100 }),
  dataServico: date('data_servico'),
  fotos: jsonb('fotos').$type<string[]>().default([]),
  fotoDestaque: text('foto_destaque'),
  ativo: boolean('ativo').default(true),
  destaque: boolean('destaque').default(false),
  criadoEm: timestamp('criado_em').defaultNow(),
})

// ── Agendamentos ────────────────────────────────────────────────────────────

export const agendamentos = pgTable('agendamentos', {
  id: serial('id').primaryKey(),
  // Cliente
  clienteNome: varchar('cliente_nome', { length: 150 }).notNull(),
  clienteTelefone: varchar('cliente_telefone', { length: 20 }).notNull(),
  clienteEmail: varchar('cliente_email', { length: 150 }),
  clienteCidade: varchar('cliente_cidade', { length: 100 }).notNull(),
  clienteEndereco: text('cliente_endereco'),
  // Serviço
  movelId: integer('movel_id').references(() => moveis.id),
  servicoId: integer('servico_id').references(() => servicos.id),
  tipoServico: tipoServicoEnum('tipo_servico').notNull(),
  descricaoCustomizada: text('descricao_customizada'),
  // Agendamento
  dataServico: date('data_servico').notNull(),
  horaInicio: time('hora_inicio').notNull(),
  horaFim: time('hora_fim').notNull(),
  duracaoMin: integer('duracao_min').notNull(),
  // Financeiro
  valorCombinado: decimal('valor_combinado', { precision: 10, scale: 2 }),
  taxaDomingo: decimal('taxa_domingo', { precision: 10, scale: 2 }).default('0'),
  // Status
  status: statusAgendamentoEnum('status').default('pendente'),
  observacoes: text('observacoes'),
  origem: varchar('origem', { length: 20 }).default('site'),
  criadoEm: timestamp('criado_em').defaultNow(),
  atualizadoEm: timestamp('atualizado_em').defaultNow(),
})

// ── Bloqueios de agenda ─────────────────────────────────────────────────────

export const bloqueiosAgenda = pgTable('bloqueios_agenda', {
  id: serial('id').primaryKey(),
  data: date('data').notNull(),
  diaInteiro: boolean('dia_inteiro').default(false),
  horaInicio: time('hora_inicio'),
  horaFim: time('hora_fim'),
  motivo: varchar('motivo', { length: 200 }),
  criadoPor: integer('criado_por').references(() => admins.id),
  criadoEm: timestamp('criado_em').defaultNow(),
})

// ── Avaliações ──────────────────────────────────────────────────────────────

export const avaliacoes = pgTable('avaliacoes', {
  id: serial('id').primaryKey(),
  autorNome: varchar('autor_nome', { length: 150 }).notNull(),
  nota: integer('nota').notNull(),
  texto: text('texto'),
  data: date('data'),
  fonte: varchar('fonte', { length: 20 }).default('google'),
  fotoAutorUrl: text('foto_autor_url'),
  aprovada: boolean('aprovada').default(true),
  destaque: boolean('destaque').default(false),
  criadoEm: timestamp('criado_em').defaultNow(),
})

// ── Blog ────────────────────────────────────────────────────────────────────

export const blogPosts = pgTable('blog_posts', {
  id: serial('id').primaryKey(),
  titulo: varchar('titulo', { length: 300 }).notNull(),
  slug: varchar('slug', { length: 320 }).notNull().unique(),
  resumo: text('resumo'),
  conteudo: text('conteudo').notNull(),
  fotoCapaUrl: text('foto_capa_url'),
  autorNome: varchar('autor_nome', { length: 100 }).default('JC Montagem'),
  palavrasChave: text('palavras_chave'),
  publicado: boolean('publicado').default(false),
  publicadoEm: timestamp('publicado_em'),
  criadoEm: timestamp('criado_em').defaultNow(),
  atualizadoEm: timestamp('atualizado_em').defaultNow(),
})

// ── Contatos recebidos ──────────────────────────────────────────────────────

export const contatos = pgTable('contatos', {
  id: serial('id').primaryKey(),
  nome: varchar('nome', { length: 150 }).notNull(),
  telefone: varchar('telefone', { length: 20 }).notNull(),
  email: varchar('email', { length: 150 }),
  mensagem: text('mensagem'),
  lido: boolean('lido').default(false),
  criadoEm: timestamp('criado_em').defaultNow(),
})

// ── Configurações do site ───────────────────────────────────────────────────

export const configuracoes = pgTable('configuracoes', {
  id: serial('id').primaryKey(),
  chave: varchar('chave', { length: 100 }).notNull().unique(),
  valor: text('valor'),
  descricao: text('descricao'),
  atualizadoEm: timestamp('atualizado_em').defaultNow(),
})
