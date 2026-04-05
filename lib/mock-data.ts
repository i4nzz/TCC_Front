import type { 
  Pai, 
  Filho, 
  Tarefa, 
  Recompensa, 
  Pontuacao, 
  Mesada, 
  RegistroFinanceiro, 
  CategoriaFinanceira 
} from './types'

// Usuarios Mock
export const mockPai: Pai = {
  id: 1,
  nome: 'Carlos Silva',
  email: 'carlos@email.com',
  dataCriacao: new Date('2024-01-01'),
  ativo: true,
  role: 'pai',
  filhos: []
}

export const mockFilhos: Filho[] = [
  {
    id: 1,
    nome: 'Lucas Silva',
    email: 'lucas@email.com',
    dataCriacao: new Date('2024-01-01'),
    ativo: true,
    role: 'filho',
    dataNascimento: new Date('2015-03-15'),
    pontuacaoTotal: 450,
    avatar: '/avatars/boy1.png'
  },
  {
    id: 2,
    nome: 'Maria Silva',
    email: 'maria@email.com',
    dataCriacao: new Date('2024-01-01'),
    ativo: true,
    role: 'filho',
    dataNascimento: new Date('2017-07-22'),
    pontuacaoTotal: 320,
    avatar: '/avatars/girl1.png'
  }
]

// Tarefas Mock
export const mockTarefas: Tarefa[] = [
  {
    id: 1,
    idFilho: 1,
    titulo: 'Arrumar o quarto',
    descricao: 'Arrumar a cama, organizar brinquedos e roupas',
    pontos: 20,
    prazo: new Date('2024-03-20'),
    statusTarefa: 'pendente',
    dataCriacao: new Date('2024-03-15'),
    categoria: 'domestica'
  },
  {
    id: 2,
    idFilho: 1,
    titulo: 'Fazer licao de casa',
    descricao: 'Completar exercicios de matematica',
    pontos: 30,
    prazo: new Date('2024-03-18'),
    statusTarefa: 'aguardando_validacao',
    dataCriacao: new Date('2024-03-14'),
    categoria: 'escolar'
  },
  {
    id: 3,
    idFilho: 1,
    titulo: 'Ajudar na cozinha',
    descricao: 'Ajudar a lavar a louca apos o jantar',
    pontos: 15,
    prazo: new Date('2024-03-19'),
    statusTarefa: 'concluida',
    dataCriacao: new Date('2024-03-13'),
    categoria: 'domestica'
  },
  {
    id: 4,
    idFilho: 2,
    titulo: 'Guardar brinquedos',
    descricao: 'Organizar todos os brinquedos na caixa',
    pontos: 10,
    prazo: new Date('2024-03-20'),
    statusTarefa: 'pendente',
    dataCriacao: new Date('2024-03-15'),
    categoria: 'domestica'
  },
  {
    id: 5,
    idFilho: 1,
    titulo: 'Ler um livro',
    descricao: 'Ler pelo menos 20 paginas de um livro',
    pontos: 25,
    prazo: new Date('2024-03-21'),
    statusTarefa: 'pendente',
    dataCriacao: new Date('2024-03-16'),
    categoria: 'escolar'
  },
  {
    id: 6,
    idFilho: 2,
    titulo: 'Estudar ingles',
    descricao: 'Praticar vocabulario por 15 minutos',
    pontos: 20,
    prazo: new Date('2024-03-22'),
    statusTarefa: 'aguardando_validacao',
    dataCriacao: new Date('2024-03-16'),
    categoria: 'escolar'
  }
]

// Recompensas Mock
export const mockRecompensas: Recompensa[] = [
  {
    id: 1,
    descricao: '30 minutos extra de videogame',
    pontosNecessarios: 50,
    ativo: true
  },
  {
    id: 2,
    descricao: 'Escolher o filme do final de semana',
    pontosNecessarios: 75,
    ativo: true
  },
  {
    id: 3,
    descricao: 'Passeio no parque',
    pontosNecessarios: 100,
    ativo: true
  },
  {
    id: 4,
    descricao: 'Sorvete especial',
    pontosNecessarios: 40,
    ativo: true
  },
  {
    id: 5,
    descricao: 'Dia sem tarefas',
    pontosNecessarios: 150,
    ativo: true
  },
  {
    id: 6,
    descricao: 'Brinquedo novo (ate R$30)',
    pontosNecessarios: 300,
    ativo: true
  }
]

// Pontuacoes Mock
export const mockPontuacoes: Pontuacao[] = [
  { id: 1, filhoId: 1, tarefaId: 3, pontos: 15, dataRegistro: new Date('2024-03-13') },
  { id: 2, filhoId: 1, pontos: 30, dataRegistro: new Date('2024-03-10') },
  { id: 3, filhoId: 1, pontos: 20, dataRegistro: new Date('2024-03-08') },
  { id: 4, filhoId: 2, pontos: 25, dataRegistro: new Date('2024-03-12') },
  { id: 5, filhoId: 2, pontos: 15, dataRegistro: new Date('2024-03-09') }
]

// Categorias Financeiras Mock
export const mockCategorias: CategoriaFinanceira[] = [
  { id: 1, nome: 'Doces e Lanches' },
  { id: 2, nome: 'Brinquedos' },
  { id: 3, nome: 'Jogos' },
  { id: 4, nome: 'Roupas' },
  { id: 5, nome: 'Poupanca' },
  { id: 6, nome: 'Outros' }
]

// Mesadas Mock
export const mockMesadas: Mesada[] = [
  { id: 1, filhoId: 1, valor: 50, mes: 1, ano: 2024 },
  { id: 2, filhoId: 1, valor: 50, mes: 2, ano: 2024 },
  { id: 3, filhoId: 1, valor: 50, mes: 3, ano: 2024 },
  { id: 4, filhoId: 2, valor: 30, mes: 1, ano: 2024 },
  { id: 5, filhoId: 2, valor: 30, mes: 2, ano: 2024 },
  { id: 6, filhoId: 2, valor: 30, mes: 3, ano: 2024 }
]

// Registros Financeiros Mock
export const mockRegistrosFinanceiros: RegistroFinanceiro[] = [
  { id: 1, filhoId: 1, categoriaId: 1, descricao: 'Chocolate', valor: 5, dataRegistro: new Date('2024-03-01'), tipo: 'saida' },
  { id: 2, filhoId: 1, categoriaId: 3, descricao: 'Jogo mobile', valor: 10, dataRegistro: new Date('2024-03-05'), tipo: 'saida' },
  { id: 3, filhoId: 1, categoriaId: 5, descricao: 'Cofrinho', valor: 15, dataRegistro: new Date('2024-03-10'), tipo: 'saida' },
  { id: 4, filhoId: 1, categoriaId: 1, descricao: 'Sorvete', valor: 8, dataRegistro: new Date('2024-03-12'), tipo: 'saida' },
  { id: 5, filhoId: 1, categoriaId: 2, descricao: 'Figurinhas', valor: 12, dataRegistro: new Date('2024-03-14'), tipo: 'saida' },
  { id: 6, filhoId: 2, categoriaId: 1, descricao: 'Pirulito', valor: 2, dataRegistro: new Date('2024-03-02'), tipo: 'saida' },
  { id: 7, filhoId: 2, categoriaId: 2, descricao: 'Boneca pequena', valor: 15, dataRegistro: new Date('2024-03-08'), tipo: 'saida' },
  { id: 8, filhoId: 2, categoriaId: 5, descricao: 'Poupanca', valor: 10, dataRegistro: new Date('2024-03-15'), tipo: 'saida' }
]

// Funcoes auxiliares para calculos
export function calcularGastosPorCategoria(filhoId: number) {
  const gastos = mockRegistrosFinanceiros.filter(r => r.filhoId === filhoId && r.tipo === 'saida')
  const porCategoria: Record<string, number> = {}
  
  gastos.forEach(gasto => {
    const categoria = mockCategorias.find(c => c.id === gasto.categoriaId)
    if (categoria) {
      porCategoria[categoria.nome] = (porCategoria[categoria.nome] || 0) + gasto.valor
    }
  })
  
  return Object.entries(porCategoria).map(([nome, valor]) => ({ nome, valor }))
}

export function calcularTotalMesada(filhoId: number, mes: number, ano: number) {
  const mesada = mockMesadas.find(m => m.filhoId === filhoId && m.mes === mes && m.ano === ano)
  return mesada?.valor || 0
}

export function calcularSaldoDisponivel(filhoId: number) {
  const totalMesadas = mockMesadas
    .filter(m => m.filhoId === filhoId)
    .reduce((acc, m) => acc + m.valor, 0)
  
  const totalGastos = mockRegistrosFinanceiros
    .filter(r => r.filhoId === filhoId && r.tipo === 'saida')
    .reduce((acc, r) => acc + r.valor, 0)
  
  return totalMesadas - totalGastos
}
