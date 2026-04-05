'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon, Star } from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { cn } from '@/lib/utils'
import { mockFilhos } from '@/lib/mock-data'

interface TaskFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit?: (data: TaskFormData) => void
}

interface TaskFormData {
  titulo: string
  descricao: string
  pontos: number
  prazo: Date
  categoria: 'domestica' | 'escolar' | 'outro'
  filhoId: number
}

export function TaskForm({ open, onOpenChange, onSubmit }: TaskFormProps) {
  const [titulo, setTitulo] = useState('')
  const [descricao, setDescricao] = useState('')
  const [pontos, setPontos] = useState(10)
  const [prazo, setPrazo] = useState<Date>()
  const [categoria, setCategoria] = useState<'domestica' | 'escolar' | 'outro'>('domestica')
  const [filhoId, setFilhoId] = useState<string>('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!prazo || !filhoId) return

    onSubmit?.({
      titulo,
      descricao,
      pontos,
      prazo,
      categoria,
      filhoId: parseInt(filhoId),
    })

    // Reset form
    setTitulo('')
    setDescricao('')
    setPontos(10)
    setPrazo(undefined)
    setCategoria('domestica')
    setFilhoId('')
    onOpenChange(false)
  }

  const pointsOptions = [5, 10, 15, 20, 25, 30, 40, 50]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Nova Tarefa</DialogTitle>
          <DialogDescription>
            Crie uma nova tarefa para seu filho completar
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Filho */}
          <div className="space-y-2">
            <Label htmlFor="filho">Para quem?</Label>
            <Select value={filhoId} onValueChange={setFilhoId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione a crianca" />
              </SelectTrigger>
              <SelectContent>
                {mockFilhos.map((filho) => (
                  <SelectItem key={filho.id} value={filho.id.toString()}>
                    {filho.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Titulo */}
          <div className="space-y-2">
            <Label htmlFor="titulo">Titulo da tarefa</Label>
            <Input
              id="titulo"
              placeholder="Ex: Arrumar o quarto"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </div>

          {/* Descricao */}
          <div className="space-y-2">
            <Label htmlFor="descricao">Descricao</Label>
            <Textarea
              id="descricao"
              placeholder="Descreva o que precisa ser feito..."
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              rows={3}
            />
          </div>

          {/* Categoria */}
          <div className="space-y-2">
            <Label>Categoria</Label>
            <div className="flex gap-2">
              {[
                { value: 'domestica', label: 'Domestica' },
                { value: 'escolar', label: 'Escolar' },
                { value: 'outro', label: 'Outro' },
              ].map((cat) => (
                <Button
                  key={cat.value}
                  type="button"
                  variant={categoria === cat.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCategoria(cat.value as typeof categoria)}
                  className="flex-1"
                >
                  {cat.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Pontos */}
          <div className="space-y-2">
            <Label>Pontos de recompensa</Label>
            <div className="flex flex-wrap gap-2">
              {pointsOptions.map((p) => (
                <Button
                  key={p}
                  type="button"
                  variant={pontos === p ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPontos(p)}
                  className="min-w-12"
                >
                  <Star className="w-3 h-3 mr-1" />
                  {p}
                </Button>
              ))}
            </div>
          </div>

          {/* Prazo */}
          <div className="space-y-2">
            <Label>Prazo</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    'w-full justify-start text-left font-normal',
                    !prazo && 'text-muted-foreground'
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {prazo ? format(prazo, "PPP", { locale: ptBR }) : 'Selecione uma data'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={prazo}
                  onSelect={setPrazo}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={!titulo || !prazo || !filhoId}>
              Criar Tarefa
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
