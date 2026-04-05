'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { mockRecompensas, mockFilhos } from '@/lib/mock-data'
import { 
  Star, 
  Gift, 
  Lock, 
  Check,
  Sparkles,
  Trophy,
  Plus
} from 'lucide-react'
import type { Recompensa, Filho } from '@/lib/types'
import { cn } from '@/lib/utils'

interface RewardsListProps {
  filhoId?: number
  userRole: 'pai' | 'filho'
  onAddReward?: () => void
}

export function RewardsList({ filhoId, userRole, onAddReward }: RewardsListProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [recompensas, setRecompensas] = useState<Recompensa[]>([])
  const [filho, setFilho] = useState<Filho | null>(null)
  const [selectedReward, setSelectedReward] = useState<Recompensa | null>(null)
  const [showRedeemDialog, setShowRedeemDialog] = useState(false)
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setRecompensas(mockRecompensas)
      if (filhoId) {
        setFilho(mockFilhos.find(f => f.id === filhoId) || null)
      }
      setIsLoading(false)
    }
    loadData()
  }, [filhoId])

  const handleRedeem = (reward: Recompensa) => {
    setSelectedReward(reward)
    setShowRedeemDialog(true)
  }

  const confirmRedeem = () => {
    setShowRedeemDialog(false)
    // Simulate redeem
    setTimeout(() => {
      setShowSuccessDialog(true)
      if (filho && selectedReward) {
        setFilho({
          ...filho,
          pontuacaoTotal: filho.pontuacaoTotal - selectedReward.pontosNecessarios
        })
      }
    }, 500)
  }

  if (isLoading) {
    return <RewardsListSkeleton />
  }

  const pontosDisponiveis = filho?.pontuacaoTotal || 0
  const sortedRecompensas = [...recompensas].sort((a, b) => a.pontosNecessarios - b.pontosNecessarios)

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">
            {userRole === 'filho' ? 'Loja de Premios' : 'Recompensas'}
          </h2>
          {userRole === 'filho' && (
            <div className="flex items-center gap-2 mt-1">
              <Star className="w-5 h-5 text-accent fill-accent" />
              <span className="font-bold text-lg">{pontosDisponiveis} pontos</span>
            </div>
          )}
        </div>
        
        {userRole === 'pai' && (
          <Button onClick={onAddReward} size="sm">
            <Plus className="w-4 h-4 mr-1" />
            Criar
          </Button>
        )}
      </div>

      {/* Rewards Grid */}
      <div className="grid gap-4">
        {sortedRecompensas.map((reward) => {
          const canRedeem = pontosDisponiveis >= reward.pontosNecessarios
          const progress = Math.min(100, (pontosDisponiveis / reward.pontosNecessarios) * 100)
          
          return (
            <Card 
              key={reward.id}
              className={cn(
                "overflow-hidden transition-all",
                canRedeem && userRole === 'filho' && "ring-2 ring-accent hover:shadow-lg"
              )}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={cn(
                    "w-14 h-14 rounded-xl flex items-center justify-center shrink-0",
                    canRedeem 
                      ? "bg-accent/20 text-accent" 
                      : "bg-muted text-muted-foreground"
                  )}>
                    <Gift className="w-7 h-7" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold">{reward.descricao}</h3>
                      <Badge variant={canRedeem ? "gold" : "outline"} className="shrink-0">
                        <Star className="w-3 h-3 mr-1" />
                        {reward.pontosNecessarios}
                      </Badge>
                    </div>

                    {userRole === 'filho' && (
                      <>
                        {/* Progress */}
                        <div className="space-y-1 mb-3">
                          <Progress 
                            value={progress} 
                            className="h-2"
                            indicatorClassName={canRedeem ? "bg-accent" : "bg-primary"}
                          />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{pontosDisponiveis} / {reward.pontosNecessarios}</span>
                            {!canRedeem && (
                              <span>Faltam {reward.pontosNecessarios - pontosDisponiveis}</span>
                            )}
                          </div>
                        </div>

                        {/* Action */}
                        <Button 
                          size="sm"
                          className="w-full"
                          variant={canRedeem ? "default" : "outline"}
                          disabled={!canRedeem}
                          onClick={() => handleRedeem(reward)}
                        >
                          {canRedeem ? (
                            <>
                              <Sparkles className="w-4 h-4 mr-2" />
                              Resgatar
                            </>
                          ) : (
                            <>
                              <Lock className="w-4 h-4 mr-2" />
                              Bloqueado
                            </>
                          )}
                        </Button>
                      </>
                    )}

                    {userRole === 'pai' && (
                      <div className="flex gap-2 mt-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          Editar
                        </Button>
                        <Button size="sm" variant="outline" className="text-destructive">
                          Remover
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Redeem Confirmation Dialog */}
      <Dialog open={showRedeemDialog} onOpenChange={setShowRedeemDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Resgatar Recompensa?</DialogTitle>
            <DialogDescription>
              Voce quer trocar seus pontos por esta recompensa?
            </DialogDescription>
          </DialogHeader>

          {selectedReward && (
            <div className="py-4">
              <Card className="bg-accent/10 border-accent/20">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Gift className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold">{selectedReward.descricao}</p>
                    <div className="flex items-center gap-1 text-sm text-accent">
                      <Star className="w-4 h-4 fill-current" />
                      {selectedReward.pontosNecessarios} pontos
                    </div>
                  </div>
                </CardContent>
              </Card>

              <p className="text-sm text-muted-foreground mt-4 text-center">
                Apos o resgate, seus pontos serao:
                <span className="font-bold block text-foreground">
                  {pontosDisponiveis - selectedReward.pontosNecessarios} pontos
                </span>
              </p>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRedeemDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={confirmRedeem}>
              <Check className="w-4 h-4 mr-2" />
              Confirmar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="text-center">
          <div className="py-8">
            <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4 animate-bounce-small">
              <Trophy className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Parabens!</h2>
            <p className="text-muted-foreground">
              Voce resgatou sua recompensa com sucesso!
            </p>
            {selectedReward && (
              <p className="font-medium mt-4 text-lg">
                {selectedReward.descricao}
              </p>
            )}
          </div>
          <Button onClick={() => setShowSuccessDialog(false)} className="w-full">
            Continuar
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function RewardsListSkeleton() {
  return (
    <div className="space-y-6 pb-20">
      <div>
        <Skeleton className="h-7 w-36 mb-2" />
        <Skeleton className="h-6 w-28" />
      </div>

      <div className="grid gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <Skeleton className="w-14 h-14 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between">
                    <Skeleton className="h-5 w-40" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                  </div>
                  <Skeleton className="h-2 w-full" />
                  <Skeleton className="h-9 w-full" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
