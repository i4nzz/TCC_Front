'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  mockMesadas, 
  mockRegistrosFinanceiros, 
  mockCategorias,
  calcularGastosPorCategoria,
  calcularSaldoDisponivel 
} from '@/lib/mock-data'
import { 
  PiggyBank, 
  TrendingDown,
  TrendingUp,
  Wallet,
  BarChart3,
  PieChart,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Lightbulb
} from 'lucide-react'
import type { RegistroFinanceiro, Mesada } from '@/lib/types'

interface FinanceDashboardProps {
  filhoId: number
  userRole: 'pai' | 'filho'
}

export function FinanceDashboard({ filhoId, userRole }: FinanceDashboardProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [registros, setRegistros] = useState<RegistroFinanceiro[]>([])
  const [mesadas, setMesadas] = useState<Mesada[]>([])
  const [gastosPorCategoria, setGastosPorCategoria] = useState<{nome: string, valor: number}[]>([])

  useEffect(() => {
    const loadData = async () => {
      await new Promise(resolve => setTimeout(resolve, 1200))
      setRegistros(mockRegistrosFinanceiros.filter(r => r.filhoId === filhoId))
      setMesadas(mockMesadas.filter(m => m.filhoId === filhoId))
      setGastosPorCategoria(calcularGastosPorCategoria(filhoId))
      setIsLoading(false)
    }
    loadData()
  }, [filhoId])

  if (isLoading) {
    return <FinanceDashboardSkeleton />
  }

  const saldo = calcularSaldoDisponivel(filhoId)
  const totalMesadas = mesadas.reduce((acc, m) => acc + m.valor, 0)
  const totalGastos = registros.filter(r => r.tipo === 'saida').reduce((acc, r) => acc + r.valor, 0)
  const percentualGasto = totalMesadas > 0 ? Math.round((totalGastos / totalMesadas) * 100) : 0

  // Find highest spending category
  const maiorGasto = gastosPorCategoria.reduce((max, cat) => 
    cat.valor > max.valor ? cat : max, 
    { nome: '', valor: 0 }
  )

  // Cores para grafico de pizza
  const cores = ['bg-chart-1', 'bg-chart-2', 'bg-chart-3', 'bg-chart-4', 'bg-chart-5']

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold">
          {userRole === 'filho' ? 'Meu Cofrinho' : 'Educacao Financeira'}
        </h2>
        <p className="text-muted-foreground">Controle seus gastos e economize</p>
      </div>

      {/* Balance Card */}
      <Card className="bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <PiggyBank className="w-6 h-6" />
              <span className="font-medium">Saldo Disponivel</span>
            </div>
            {userRole === 'pai' && (
              <Button size="sm" variant="secondary" className="bg-secondary-foreground/20">
                <Plus className="w-4 h-4 mr-1" />
                Mesada
              </Button>
            )}
          </div>
          <p className="text-4xl font-bold mb-2">R$ {saldo.toFixed(2)}</p>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <ArrowUpRight className="w-4 h-4" />
              <span>R$ {totalMesadas.toFixed(2)} recebido</span>
            </div>
            <div className="flex items-center gap-1">
              <ArrowDownRight className="w-4 h-4" />
              <span>R$ {totalGastos.toFixed(2)} gasto</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Spending Summary */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-5 h-5 text-destructive" />
              <span className="text-sm text-muted-foreground">Gastos</span>
            </div>
            <p className="text-2xl font-bold">R$ {totalGastos.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {percentualGasto}% da mesada
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-success" />
              <span className="text-sm text-muted-foreground">Economias</span>
            </div>
            <p className="text-2xl font-bold">R$ {saldo.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {100 - percentualGasto}% guardado
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Insight Card */}
      {maiorGasto.nome && (
        <Card className="bg-accent/10 border-accent/20">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-medium">Dica Financeira</p>
                <p className="text-sm text-muted-foreground">
                  Sua maior categoria de gasto e <strong>{maiorGasto.nome}</strong> com R$ {maiorGasto.valor.toFixed(2)}. 
                  Que tal economizar um pouco aqui?
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Charts Section */}
      <Tabs defaultValue="categorias">
        <TabsList className="w-full">
          <TabsTrigger value="categorias" className="flex-1">
            <PieChart className="w-4 h-4 mr-2" />
            Categorias
          </TabsTrigger>
          <TabsTrigger value="historico" className="flex-1">
            <BarChart3 className="w-4 h-4 mr-2" />
            Historico
          </TabsTrigger>
        </TabsList>

        <TabsContent value="categorias" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Gastos por Categoria</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Simple pie chart visualization */}
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-40 h-40">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    {gastosPorCategoria.reduce((acc, cat, i) => {
                      const percent = totalGastos > 0 ? (cat.valor / totalGastos) * 100 : 0
                      const offset = acc.offset
                      acc.offset += percent
                      acc.elements.push(
                        <circle
                          key={cat.nome}
                          cx="50"
                          cy="50"
                          r="40"
                          fill="transparent"
                          stroke={`hsl(var(--chart-${(i % 5) + 1}))`}
                          strokeWidth="20"
                          strokeDasharray={`${percent * 2.51} ${251 - percent * 2.51}`}
                          strokeDashoffset={-offset * 2.51}
                        />
                      )
                      return acc
                    }, { offset: 0, elements: [] as JSX.Element[] }).elements}
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-2xl font-bold">R${totalGastos}</p>
                      <p className="text-xs text-muted-foreground">Total</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="space-y-3">
                {gastosPorCategoria.map((cat, i) => {
                  const percent = totalGastos > 0 ? Math.round((cat.valor / totalGastos) * 100) : 0
                  return (
                    <div key={cat.nome} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${cores[i % cores.length]}`} />
                        <span className="text-sm">{cat.nome}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">R$ {cat.valor.toFixed(2)}</span>
                        <Badge variant="outline" className="text-xs">
                          {percent}%
                        </Badge>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="historico" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Ultimas Transacoes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {registros.slice(0, 8).map((registro) => {
                  const categoria = mockCategorias.find(c => c.id === registro.categoriaId)
                  return (
                    <div key={registro.id} className="flex items-center justify-between py-2 border-b last:border-0">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          registro.tipo === 'entrada' ? 'bg-success/20' : 'bg-destructive/20'
                        }`}>
                          {registro.tipo === 'entrada' ? (
                            <ArrowUpRight className="w-4 h-4 text-success" />
                          ) : (
                            <ArrowDownRight className="w-4 h-4 text-destructive" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{registro.descricao}</p>
                          <p className="text-xs text-muted-foreground">{categoria?.nome}</p>
                        </div>
                      </div>
                      <span className={`font-medium ${
                        registro.tipo === 'entrada' ? 'text-success' : 'text-destructive'
                      }`}>
                        {registro.tipo === 'entrada' ? '+' : '-'}R$ {registro.valor.toFixed(2)}
                      </span>
                    </div>
                  )
                })}
              </div>

              {userRole === 'pai' && (
                <Button variant="outline" className="w-full mt-4">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Registro
                </Button>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function FinanceDashboardSkeleton() {
  return (
    <div className="space-y-6 pb-20">
      <div>
        <Skeleton className="h-7 w-40 mb-2" />
        <Skeleton className="h-4 w-56" />
      </div>

      <Card className="bg-secondary">
        <CardContent className="p-6 space-y-4">
          <Skeleton className="h-5 w-32 bg-secondary-foreground/20" />
          <Skeleton className="h-10 w-40 bg-secondary-foreground/20" />
          <Skeleton className="h-4 w-64 bg-secondary-foreground/20" />
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4 space-y-2">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-3 w-16" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 space-y-2">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-3 w-16" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-4">
          <Skeleton className="w-40 h-40 rounded-full mx-auto mb-4" />
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
