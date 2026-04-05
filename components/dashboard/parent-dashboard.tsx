'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { mockFilhos, mockTarefas, mockPontuacoes, calcularSaldoDisponivel } from '@/lib/mock-data'
import { 
  Users, 
  CheckCircle2, 
  Clock, 
  Star, 
  TrendingUp,
  Plus,
  ChevronRight,
  AlertCircle
} from 'lucide-react'
import type { Filho, Tarefa } from '@/lib/types'

interface ParentDashboardProps {
  onNavigate: (tab: string) => void
  onSelectFilho: (id: number) => void
}

export function ParentDashboard({ onNavigate, onSelectFilho }: ParentDashboardProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [filhos, setFilhos] = useState<Filho[]>([])
  const [tarefas, setTarefas] = useState<Tarefa[]>([])

  useEffect(() => {
    const loadData = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setFilhos(mockFilhos)
      setTarefas(mockTarefas)
      setIsLoading(false)
    }
    loadData()
  }, [])

  const pendingValidation = tarefas.filter(t => t.statusTarefa === 'aguardando_validacao')
  const completedToday = tarefas.filter(t => 
    t.statusTarefa === 'concluida' && 
    new Date(t.dataCriacao).toDateString() === new Date().toDateString()
  )

  const totalTarefasConcluidas = tarefas.filter(t => t.statusTarefa === 'concluida').length
  const totalTarefas = tarefas.length
  const taxaConclusao = totalTarefas > 0 ? Math.round((totalTarefasConcluidas / totalTarefas) * 100) : 0

  if (isLoading) {
    return <ParentDashboardSkeleton />
  }

  return (
    <div className="space-y-6 pb-20">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold">Ola, Carlos!</h1>
        <p className="text-muted-foreground">Veja como seus filhos estao progredindo</p>
      </div>

      {/* Alert for pending validations */}
      {pendingValidation.length > 0 && (
        <Card className="border-warning bg-warning/10">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-warning" />
              </div>
              <div className="flex-1">
                <p className="font-medium">
                  {pendingValidation.length} tarefa{pendingValidation.length > 1 ? 's' : ''} aguardando validacao
                </p>
                <p className="text-sm text-muted-foreground">
                  Clique para revisar
                </p>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onNavigate('tarefas')}
              >
                Ver
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Taxa de Conclusao</p>
                <p className="text-2xl font-bold">{taxaConclusao}%</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-success" />
              </div>
            </div>
            <Progress value={taxaConclusao} className="mt-2 h-2" indicatorClassName="bg-success" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tarefas Ativas</p>
                <p className="text-2xl font-bold">{tarefas.filter(t => t.statusTarefa === 'pendente').length}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Children Overview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Meus Filhos</h2>
          <Button variant="ghost" size="sm">
            <Plus className="w-4 h-4 mr-1" />
            Adicionar
          </Button>
        </div>

        <div className="space-y-3">
          {filhos.map((filho) => {
            const filhoTarefas = tarefas.filter(t => t.idFilho === filho.id)
            const filhoPendentes = filhoTarefas.filter(t => t.statusTarefa === 'pendente').length
            const filhoConcluidas = filhoTarefas.filter(t => t.statusTarefa === 'concluida').length
            const saldo = calcularSaldoDisponivel(filho.id)

            return (
              <Card 
                key={filho.id} 
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => onSelectFilho(filho.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-14 h-14">
                      <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                        {filho.nome.charAt(0)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold">{filho.nome}</h3>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>

                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-accent fill-accent" />
                          <span className="font-medium">{filho.pontuacaoTotal} pts</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{filhoPendentes} pendente{filhoPendentes !== 1 ? 's' : ''}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          R$ {saldo.toFixed(2)} disponivel
                        </Badge>
                        {filhoConcluidas > 0 && (
                          <Badge variant="success" className="text-xs">
                            {filhoConcluidas} concluida{filhoConcluidas > 1 ? 's' : ''}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Acoes Rapidas</h2>
        <div className="grid grid-cols-2 gap-3">
          <Button 
            variant="outline" 
            className="h-auto py-4 flex-col"
            onClick={() => onNavigate('tarefas')}
          >
            <CheckCircle2 className="w-6 h-6 mb-2 text-primary" />
            <span>Nova Tarefa</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-auto py-4 flex-col"
            onClick={() => onNavigate('recompensas')}
          >
            <Star className="w-6 h-6 mb-2 text-accent" />
            <span>Recompensas</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

function ParentDashboardSkeleton() {
  return (
    <div className="space-y-6 pb-20">
      <div>
        <Skeleton className="h-8 w-48 mb-2" />
        <Skeleton className="h-4 w-64" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <Skeleton className="h-4 w-24 mb-2" />
            <Skeleton className="h-8 w-16 mb-2" />
            <Skeleton className="h-2 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <Skeleton className="h-4 w-24 mb-2" />
            <Skeleton className="h-8 w-16" />
          </CardContent>
        </Card>
      </div>

      <div>
        <Skeleton className="h-6 w-32 mb-4" />
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <Skeleton className="w-14 h-14 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-4 w-48" />
                    <Skeleton className="h-5 w-40" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
