'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/contexts/auth-context'
import { mockFilhos, mockTarefas, mockPontuacoes } from '@/lib/mock-data'
import { 
  User, 
  Star, 
  Trophy,
  Target,
  Settings,
  Bell,
  Moon,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Award
} from 'lucide-react'
import type { Filho } from '@/lib/types'

interface ProfileScreenProps {
  filhoId?: number
  userRole: 'pai' | 'filho'
}

export function ProfileScreen({ filhoId, userRole }: ProfileScreenProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [filho, setFilho] = useState<Filho | null>(null)
  const { user, logout } = useAuth()

  useEffect(() => {
    const loadData = async () => {
      await new Promise(resolve => setTimeout(resolve, 800))
      if (filhoId) {
        setFilho(mockFilhos.find(f => f.id === filhoId) || null)
      }
      setIsLoading(false)
    }
    loadData()
  }, [filhoId])

  if (isLoading) {
    return <ProfileScreenSkeleton />
  }

  // Stats for child profile
  const tarefasConcluidas = filhoId 
    ? mockTarefas.filter(t => t.idFilho === filhoId && t.statusTarefa === 'concluida').length 
    : 0
  const pontosGanhos = filhoId
    ? mockPontuacoes.filter(p => p.filhoId === filhoId).reduce((acc, p) => acc + p.pontos, 0)
    : 0

  // Levels based on points
  const nivel = Math.floor((filho?.pontuacaoTotal || 0) / 100) + 1
  const pontosProximoNivel = nivel * 100
  const progressoNivel = filho 
    ? ((filho.pontuacaoTotal % 100) / 100) * 100 
    : 0

  const badges = [
    { nome: 'Iniciante', conquistado: true, icon: Star },
    { nome: 'Ajudante', conquistado: tarefasConcluidas >= 5, icon: Target },
    { nome: 'Campeao', conquistado: tarefasConcluidas >= 10, icon: Trophy },
    { nome: 'Mestre', conquistado: tarefasConcluidas >= 20, icon: Award },
  ]

  return (
    <div className="space-y-6 pb-20">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="w-20 h-20">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                {(userRole === 'filho' ? filho?.nome : user?.nome)?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-xl font-bold">
                {userRole === 'filho' ? filho?.nome : user?.nome}
              </h2>
              <p className="text-muted-foreground">
                {userRole === 'filho' ? `Nivel ${nivel}` : 'Responsavel'}
              </p>
              
              {userRole === 'filho' && filho && (
                <div className="flex items-center gap-2 mt-2">
                  <Star className="w-5 h-5 text-accent fill-accent" />
                  <span className="font-bold">{filho.pontuacaoTotal} pontos</span>
                </div>
              )}
            </div>
            <Button variant="outline" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
          </div>

          {/* Level Progress (for children) */}
          {userRole === 'filho' && filho && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Nivel {nivel}</span>
                <span className="text-muted-foreground">
                  {filho.pontuacaoTotal % 100} / 100 para nivel {nivel + 1}
                </span>
              </div>
              <Progress value={progressoNivel} className="h-3" indicatorClassName="bg-accent" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats (for children) */}
      {userRole === 'filho' && (
        <div className="grid grid-cols-3 gap-3">
          <Card>
            <CardContent className="p-3 text-center">
              <Trophy className="w-6 h-6 mx-auto text-accent mb-1" />
              <p className="text-xl font-bold">{tarefasConcluidas}</p>
              <p className="text-xs text-muted-foreground">Missoes</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <Star className="w-6 h-6 mx-auto text-accent mb-1" />
              <p className="text-xl font-bold">{pontosGanhos}</p>
              <p className="text-xs text-muted-foreground">Pontos</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <Award className="w-6 h-6 mx-auto text-accent mb-1" />
              <p className="text-xl font-bold">{badges.filter(b => b.conquistado).length}</p>
              <p className="text-xs text-muted-foreground">Badges</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Badges (for children) */}
      {userRole === 'filho' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Award className="w-5 h-5" />
              Minhas Conquistas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-3">
              {badges.map((badge) => {
                const Icon = badge.icon
                return (
                  <div 
                    key={badge.nome}
                    className={`flex flex-col items-center p-2 rounded-lg ${
                      badge.conquistado ? 'bg-accent/20' : 'bg-muted opacity-50'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-1 ${
                      badge.conquistado ? 'bg-accent text-accent-foreground' : 'bg-muted-foreground/20'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs text-center font-medium">{badge.nome}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Configuracoes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span>Notificacoes</span>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <Moon className="w-5 h-5 text-muted-foreground" />
              <span>Modo Escuro</span>
            </div>
            <Switch />
          </div>
          <Separator />
          <button className="flex items-center justify-between py-3 w-full">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-muted-foreground" />
              <span>Privacidade</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
          <Separator />
          <button className="flex items-center justify-between py-3 w-full">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-muted-foreground" />
              <span>Ajuda</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </CardContent>
      </Card>

      {/* Logout */}
      <Button 
        variant="outline" 
        className="w-full text-destructive border-destructive/30 hover:bg-destructive/10"
        onClick={logout}
      >
        <LogOut className="w-4 h-4 mr-2" />
        Sair da conta
      </Button>

      {/* Version */}
      <p className="text-center text-xs text-muted-foreground">
        TarefaKids v1.0.0 - Prototipo
      </p>
    </div>
  )
}

function ProfileScreenSkeleton() {
  return (
    <div className="space-y-6 pb-20">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Skeleton className="w-20 h-20 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-5 w-24" />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-3 w-full" />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3].map(i => (
          <Card key={i}>
            <CardContent className="p-3 text-center space-y-2">
              <Skeleton className="w-6 h-6 mx-auto rounded" />
              <Skeleton className="h-6 w-10 mx-auto" />
              <Skeleton className="h-3 w-12 mx-auto" />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <Skeleton className="h-5 w-32" />
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex flex-col items-center">
                <Skeleton className="w-10 h-10 rounded-full mb-1" />
                <Skeleton className="h-3 w-12" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
