'use client'

import { useState, useEffect } from 'react'
import { TaskCard, TaskCardSkeleton } from './task-card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Plus, Filter } from 'lucide-react'
import type { Tarefa } from '@/lib/types'
import { mockTarefas } from '@/lib/mock-data'
import { Empty } from '@/components/ui/empty'

interface TaskListProps {
  filhoId?: number
  userRole: 'pai' | 'filho'
  onAddTask?: () => void
}

export function TaskList({ filhoId, userRole, onAddTask }: TaskListProps) {
  const [tasks, setTasks] = useState<Tarefa[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('todas')

  useEffect(() => {
    // Simular carregamento de API
    const loadTasks = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1200))
      
      let filteredTasks = mockTarefas
      if (filhoId) {
        filteredTasks = mockTarefas.filter(t => t.idFilho === filhoId)
      }
      
      setTasks(filteredTasks)
      setIsLoading(false)
    }

    loadTasks()
  }, [filhoId])

  const handleComplete = (taskId: number) => {
    setTasks(prev => 
      prev.map(t => 
        t.id === taskId 
          ? { ...t, statusTarefa: 'aguardando_validacao' as const }
          : t
      )
    )
  }

  const handleValidate = (taskId: number, approved: boolean) => {
    setTasks(prev => 
      prev.map(t => 
        t.id === taskId 
          ? { ...t, statusTarefa: approved ? 'concluida' as const : 'pendente' as const }
          : t
      )
    )
  }

  const filteredTasks = tasks.filter(task => {
    if (activeFilter === 'todas') return true
    if (activeFilter === 'pendentes') return task.statusTarefa === 'pendente'
    if (activeFilter === 'aguardando') return task.statusTarefa === 'aguardando_validacao'
    if (activeFilter === 'concluidas') return task.statusTarefa === 'concluida'
    return true
  })

  const pendingCount = tasks.filter(t => t.statusTarefa === 'pendente').length
  const waitingCount = tasks.filter(t => t.statusTarefa === 'aguardando_validacao').length

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">
            {userRole === 'filho' ? 'Minhas Missoes' : 'Tarefas'}
          </h2>
          <p className="text-sm text-muted-foreground">
            {pendingCount} pendente{pendingCount !== 1 ? 's' : ''}
            {waitingCount > 0 && ` • ${waitingCount} aguardando`}
          </p>
        </div>
        
        {userRole === 'pai' && (
          <Button onClick={onAddTask} size="sm">
            <Plus className="w-4 h-4 mr-1" />
            Nova
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {['todas', 'pendentes', 'aguardando', 'concluidas'].map((filter) => (
          <Button
            key={filter}
            variant={activeFilter === filter ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveFilter(filter)}
            className="shrink-0"
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </Button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {isLoading ? (
          <>
            <TaskCardSkeleton />
            <TaskCardSkeleton />
            <TaskCardSkeleton />
          </>
        ) : filteredTasks.length === 0 ? (
          <Empty
            title="Nenhuma tarefa encontrada"
            description={
              activeFilter === 'todas' 
                ? 'Crie uma nova tarefa para comecar'
                : 'Nenhuma tarefa com esse status'
            }
          />
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              userRole={userRole}
              onComplete={handleComplete}
              onValidate={handleValidate}
            />
          ))
        )}
      </div>
    </div>
  )
}
