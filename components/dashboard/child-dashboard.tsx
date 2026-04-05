'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { mockFilhos, mockTarefas, mockRecompensas, calcularSaldoDisponivel } from '@/lib/mock-data'
import { 
  Star, 
  Trophy, 
  Target,
  Flame,
  ChevronRight,
  Sparkles,
  PiggyBank
} from 'lucide-react'
import type { Filho, Tarefa, Recompensa } from '@/lib/types'

interface ChildDashboardProps {
  filhoId: number
  onNavigate: (tab: string) => void
}

export function ChildDashboard({ filhoId, onNavigate }: ChildDashboardProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [filho, setFilho] = useState<Filho | null>(null)
  const [tarefas, setTarefas] = useState<Tarefa[]>([])
  const [proximaRecompensa, setProximaRecompensa] = useState<Recompensa | null>(null)

  useEffect(() => {
    const loadData = async () => {
      await new Promise(resolve => setTimeout(resolve, 800))
      const foundFilho = mockFilhos.find(f => f.id === filhoId) || mockFilhos[0]
      setFilho(foundFilho)
      setTarefas(mockTarefas.filter(t => t.idFilho === filhoId))
      
      // Find the next reachable reward
      const sortedRecompensas = [...mockRecompensas].sort((a, b) => a.pontosNecessarios - b.pontosNecessarios)
      const proxima = sortedRecompensas.find(r => r.pontosNecessarios > foundFilho.pontuacaoTotal)
      setProximaRecompensa(proxima || null)
      
      setIsLoading(false)
    }
    loadData()
  }, [filhoId])

  if (isLoading || !filho) {
    return <ChildDashboardSkeleton />
  }

  const tarefasPendentes = tarefas.filter(t => t.statusTarefa === 'pendente')
  const tarefasConcluidas = tarefas.filter(t => t.statusTarefa === 'concluida')
  const saldo = calcularSaldoDisponivel(filhoId)

  // Calculate progress to next reward
  const pontosParaProxima = proximaRecompensa 
    ? proximaRecompensa.pontosNecessarios - filho.pontuacaoTotal 
    : 0
  const progressoRecompensa = proximaRecompensa
    ? Math.min(100, (filho.pontuacaoTotal / proximaRecompensa.pontosNecessarios) * 100)
    : 100

  // Calculate streak (mock - would come from API)
  const streak = 5

  return (
    <div className="space-y-6 pb-20">
      {/* Hero Card */}
      <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="w-16 h-16 border-4 border-primary-foreground/20">
              <AvatarFallback className="bg-primary-foreground/20 text-primary-foreground text-2xl">
                {filho.nome.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-xl font-bold">Ola, {filho.nome.split(' ')[0]}!</h1>
              <p className="text-primary-foreground/80">Vamos completar missoes hoje?</p>
            </div>
          </div>

          {/* Points and Streak */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-primary-foreground/10 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-5 h-5 fill-current" />
                <span className="text-sm font-medium">Meus Pontos</span>
              </div>
              <p className="text-3xl font-bold">{filho.pontuacaoTotal}</p>
            </div>
            <div className="bg-primary-foreground/10 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Flame className="w-5 h-5" />
                <span className="text-sm font-medium">Sequencia</span>
              </div>
              <p className="text-3xl font-bold">{streak} dias</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Reward Progress */}
      {proximaRecompensa && (
        <Card 
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => onNavigate('recompensas')}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-accent" />
                <span className="font-medium">Proxima Recompensa</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
            
            <p className="text-sm text-muted-foreground mb-2">
              {proximaRecompensa.descricao}
            </p>
            
            <div className="space-y-2">
              <Progress value={progressoRecompensa} className="h-3" indicatorClassName="bg-accent" />
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">
                  {filho.pontuacaoTotal} / {proximaRecompensa.pontosNecessarios} pontos
                </span>
                <span className="font-medium text-accent">
                  Faltam {pontosParaProxima}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="p-3 text-center">
            <Target className="w-6 h-6 mx-auto text-primary mb-1" />
            <p className="text-2xl font-bold">{tarefasPendentes.length}</p>
            <p className="text-xs text-muted-foreground">Missoes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 text-center">
            <Sparkles className="w-6 h-6 mx-auto text-success mb-1" />
            <p className="text-2xl font-bold">{tarefasConcluidas.length}</p>
            <p className="text-xs text-muted-foreground">Concluidas</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 text-center">
            <PiggyBank className="w-6 h-6 mx-auto text-secondary mb-1" />
            <p className="text-2xl font-bold">R${saldo}</p>
            <p className="text-xs text-muted-foreground">Cofrinho</p>
          </CardContent>
        </Card>
      </div>

      {/* Pending Tasks Preview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Missoes de Hoje</h2>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate('tarefas')}
          >
            Ver todas
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        {tarefasPendentes.length === 0 ? (
          <Card className="bg-success/10 border-success/20">
            <CardContent className="p-6 text-center">
              <Sparkles className="w-12 h-12 mx-auto text-success mb-2" />
              <p className="font-medium">Parabens!</p>
              <p className="text-sm text-muted-foreground">
                Voce completou todas as missoes de hoje
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {tarefasPendentes.slice(0, 3).map((tarefa) => (
              <Card 
                key={tarefa.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => onNavigate('tarefas')}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium">{tarefa.titulo}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {tarefa.descricao}
                      </p>
                    </div>
                    <Badge variant="gold" className="ml-4">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      {tarefa.pontos}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Motivation Card */}
      <Card className="bg-gradient-to-r from-accent/20 to-secondary/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center">
              <Trophy className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="font-medium">Continue assim!</p>
              <p className="text-sm text-muted-foreground">
                Voce esta quase na proxima recompensa
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ChildDashboardSkeleton() {
  return (
    <div className="space-y-6 pb-20">
      <Card className="bg-primary">
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <Skeleton className="w-16 h-16 rounded-full bg-primary-foreground/20" />
            <div className="space-y-2">
              <Skeleton className="h-6 w-32 bg-primary-foreground/20" />
              <Skeleton className="h-4 w-48 bg-primary-foreground/20" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-20 rounded-xl bg-primary-foreground/10" />
            <Skeleton className="h-20 rounded-xl bg-primary-foreground/10" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4 space-y-3">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-3 w-full" />
        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3].map(i => (
          <Card key={i}>
            <CardContent className="p-3 text-center space-y-2">
              <Skeleton className="w-6 h-6 mx-auto rounded" />
              <Skeleton className="h-8 w-12 mx-auto" />
              <Skeleton className="h-3 w-16 mx-auto" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
