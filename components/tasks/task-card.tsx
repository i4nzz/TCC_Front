'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import type { Tarefa } from '@/lib/types'
import { 
  Star, 
  Clock, 
  CheckCircle2, 
  Camera, 
  Home, 
  BookOpen, 
  MoreHorizontal,
  Check,
  X
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

interface TaskCardProps {
  task: Tarefa
  userRole: 'pai' | 'filho'
  onComplete?: (taskId: number) => void
  onValidate?: (taskId: number, approved: boolean) => void
}

const categoryIcons = {
  domestica: Home,
  escolar: BookOpen,
  outro: MoreHorizontal,
}

const statusConfig = {
  pendente: { label: 'Pendente', variant: 'outline' as const, color: 'text-muted-foreground' },
  aguardando_validacao: { label: 'Aguardando', variant: 'warning' as const, color: 'text-warning' },
  concluida: { label: 'Concluida', variant: 'success' as const, color: 'text-success' },
  expirada: { label: 'Expirada', variant: 'destructive' as const, color: 'text-destructive' },
}

export function TaskCard({ task, userRole, onComplete, onValidate }: TaskCardProps) {
  const [showProofDialog, setShowProofDialog] = useState(false)
  const CategoryIcon = categoryIcons[task.categoria]
  const status = statusConfig[task.statusTarefa]
  
  const daysLeft = Math.ceil((new Date(task.prazo).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  const isUrgent = daysLeft <= 1 && task.statusTarefa === 'pendente'

  return (
    <Card className={cn(
      "overflow-hidden transition-all hover:shadow-md",
      isUrgent && "border-destructive/50 bg-destructive/5",
      task.statusTarefa === 'concluida' && "opacity-75"
    )}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          {/* Category Icon */}
          <div className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
            task.categoria === 'domestica' && "bg-primary/10 text-primary",
            task.categoria === 'escolar' && "bg-secondary/20 text-secondary",
            task.categoria === 'outro' && "bg-accent/20 text-accent-foreground"
          )}>
            <CategoryIcon className="w-5 h-5" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h3 className={cn(
                "font-semibold text-sm truncate",
                task.statusTarefa === 'concluida' && "line-through text-muted-foreground"
              )}>
                {task.titulo}
              </h3>
              <Badge variant={status.variant} className="shrink-0 text-xs">
                {status.label}
              </Badge>
            </div>
            
            <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
              {task.descricao}
            </p>

            {/* Meta info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Points */}
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-accent fill-accent" />
                  <span className="text-sm font-bold">{task.pontos}</span>
                </div>
                
                {/* Deadline */}
                <div className={cn(
                  "flex items-center gap-1 text-xs",
                  isUrgent ? "text-destructive" : "text-muted-foreground"
                )}>
                  <Clock className="w-3 h-3" />
                  <span>
                    {daysLeft > 0 
                      ? `${daysLeft} dia${daysLeft > 1 ? 's' : ''}`
                      : daysLeft === 0 
                        ? 'Hoje'
                        : 'Atrasada'
                    }
                  </span>
                </div>
              </div>

              {/* Actions */}
              {userRole === 'filho' && task.statusTarefa === 'pendente' && (
                <Dialog open={showProofDialog} onOpenChange={setShowProofDialog}>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="outline" className="h-8">
                      <Camera className="w-4 h-4 mr-1" />
                      Enviar
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Enviar comprovacao</DialogTitle>
                      <DialogDescription>
                        Tire uma foto mostrando que voce completou a tarefa
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                        <Camera className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Clique para tirar foto ou escolher da galeria
                        </p>
                      </div>
                      <Button 
                        className="w-full" 
                        onClick={() => {
                          onComplete?.(task.id)
                          setShowProofDialog(false)
                        }}
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Enviar para validacao
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              )}

              {userRole === 'pai' && task.statusTarefa === 'aguardando_validacao' && (
                <div className="flex items-center gap-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="h-8 text-destructive border-destructive/50 hover:bg-destructive/10"
                    onClick={() => onValidate?.(task.id, false)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    className="h-8 bg-success hover:bg-success/90"
                    onClick={() => onValidate?.(task.id, true)}
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                </div>
              )}

              {task.statusTarefa === 'concluida' && (
                <CheckCircle2 className="w-5 h-5 text-success" />
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Skeleton for loading state
export function TaskCardSkeleton() {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-muted animate-pulse" />
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <div className="h-4 w-32 bg-muted rounded animate-pulse" />
              <div className="h-5 w-16 bg-muted rounded-full animate-pulse" />
            </div>
            <div className="h-3 w-full bg-muted rounded animate-pulse" />
            <div className="h-3 w-2/3 bg-muted rounded animate-pulse" />
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-3">
                <div className="h-4 w-12 bg-muted rounded animate-pulse" />
                <div className="h-4 w-16 bg-muted rounded animate-pulse" />
              </div>
              <div className="h-8 w-20 bg-muted rounded animate-pulse" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
