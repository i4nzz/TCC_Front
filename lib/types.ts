// Tipos baseados no modelo de dados do TCC

export type UserRole = 'pai' | 'filho'

export interface Usuario {
  id: number
  nome: string
  email: string
  dataCriacao: Date
  ativo: boolean
  role: UserRole
}

export interface Pai extends Usuario {
  role: 'pai'
  filhos: Filho[]
}

export interface Filho extends Usuario {
  role: 'filho'
  dataNascimento: Date
  pontuacaoTotal: number
  avatar?: string
}

export interface Tarefa {
  id: number
  idFilho: number
  titulo: string
  descricao: string
  pontos: number
  prazo: Date
  statusTarefa: 'pendente' | 'aguardando_validacao' | 'concluida' | 'expirada'
  dataCriacao: Date
  categoria: 'domestica' | 'escolar' | 'outro'
}

export interface ComprovacaoTarefa {
  id: number
  tarefaId: number
  urlFoto: string
  dataEnvio: Date
  statusValidacao: boolean
  dataValidacao?: Date
}

export interface Pontuacao {
  id: number
  filhoId: number
  tarefaId?: number
  pontos: number
  dataRegistro: Date
}

export interface Recompensa {
  id: number
  filhoId?: number
  descricao: string
  pontosNecessarios: number
  ativo: boolean
}

export interface RecompensaResgatada {
  id: number
  recompensaId: number
  filhoId: number
  dataResgate: Date
}

export interface Mesada {
  id: number
  filhoId: number
  valor: number
  mes: number
  ano: number
}

export interface CategoriaFinanceira {
  id: number
  nome: string
}

export interface RegistroFinanceiro {
  id: number
  filhoId: number
  categoriaId: number
  mesadaId?: number
  descricao: string
  valor: number
  dataRegistro: Date
  tipo: 'entrada' | 'saida'
}

// Auth context type
export interface AuthState {
  user: Usuario | null
  isAuthenticated: boolean
  isLoading: boolean
}
