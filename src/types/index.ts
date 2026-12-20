export type CategoriaMovel =
  | 'quarto'
  | 'sala'
  | 'cozinha'
  | 'escritorio'
  | 'banheiro'
  | 'area_varanda'
  | 'infantil'
  | 'outro'

export type StatusAgendamento =
  | 'pendente'
  | 'confirmado'
  | 'em_andamento'
  | 'concluido'
  | 'cancelado'

export type TipoServico =
  | 'montagem'
  | 'desmontagem'
  | 'montagem_desmontagem'
  | 'conserto'
  | 'regulagem'
  | 'instalacao'
  | 'outro'

export interface Movel {
  id: number
  nome: string
  slug: string
  categoria: CategoriaMovel
  descricao?: string | null
  marcaFabricante?: string | null
  tempoMontagemMin: number
  precoMontagemDe: string
  precoMontagemAte?: string | null
  ativo: boolean
  destaque: boolean
  fotoUrl?: string | null
}

export interface Servico {
  id: number
  nome: string
  slug: string
  descricao?: string | null
  descricaoLonga?: string | null
  tipo: TipoServico
  tempoEstimadoMin?: number | null
  precoDe?: string | null
  precoAte?: string | null
  ativo: boolean
  destaque: boolean
  iconUrl?: string | null
  palavrasChave?: string | null
}

export interface PortfolioItem {
  id: number
  titulo: string
  slug: string
  descricao?: string | null
  categoria?: CategoriaMovel | null
  clienteCidade?: string | null
  dataServico?: string | null
  fotos: string[]
  fotoDestaque?: string | null
  ativo: boolean
  destaque: boolean
}

export interface Avaliacao {
  id: number
  autorNome: string
  nota: number
  texto?: string | null
  data?: string | null
  fonte: string
  fotoAutorUrl?: string | null
  aprovada: boolean
  destaque: boolean
}

export interface BlogPost {
  id: number
  titulo: string
  slug: string
  resumo?: string | null
  conteudo: string
  fotoCapaUrl?: string | null
  autorNome: string
  palavrasChave?: string | null
  publicado: boolean
  publicadoEm?: Date | null
  criadoEm: Date
}

export interface Agendamento {
  id: number
  clienteNome: string
  clienteTelefone: string
  clienteEmail?: string | null
  clienteCidade: string
  clienteEndereco?: string | null
  movelId?: number | null
  servicoId?: number | null
  tipoServico: TipoServico
  descricaoCustomizada?: string | null
  dataServico: string
  horaInicio: string
  horaFim: string
  duracaoMin: number
  valorCombinado?: string | null
  taxaDomingo?: string | null
  status: StatusAgendamento
  observacoes?: string | null
  origem: string
  criadoEm: Date
}

export interface SlotDisponibilidade {
  data: string
  diaSemana: string
  disponivel: boolean
  taxaAdicional?: number
  slotsDisponiveis: string[]
  slotsOcupados: { inicio: string; fim: string; motivo: string }[]
  agendamentosRestantes: number
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}
