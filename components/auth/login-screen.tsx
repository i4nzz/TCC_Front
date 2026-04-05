'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Spinner } from '@/components/ui/spinner'
import { useAuth } from '@/contexts/auth-context'
import type { UserRole } from '@/lib/types'
import { Star, Users, Trophy, PiggyBank } from 'lucide-react'

export function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [activeTab, setActiveTab] = useState<UserRole>('pai')
  const { login, isLoading } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await login(email, password, activeTab)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex flex-col items-center justify-center p-4">
      {/* Logo e Titulo */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center">
            <Star className="w-10 h-10 text-primary-foreground" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-foreground">TarefaKids</h1>
        <p className="text-muted-foreground mt-2">Tarefas divertidas, recompensas incriveis</p>
      </div>

      {/* Features */}
      <div className="grid grid-cols-3 gap-4 mb-8 max-w-sm w-full">
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-2">
            <Trophy className="w-6 h-6 text-accent-foreground" />
          </div>
          <span className="text-xs text-muted-foreground">Recompensas</span>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-2">
            <Users className="w-6 h-6 text-secondary" />
          </div>
          <span className="text-xs text-muted-foreground">Familia</span>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-2">
            <PiggyBank className="w-6 h-6 text-primary" />
          </div>
          <span className="text-xs text-muted-foreground">Financas</span>
        </div>
      </div>

      {/* Card de Login */}
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle>Entrar</CardTitle>
          <CardDescription>Escolha seu perfil para continuar</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as UserRole)}>
            <TabsList className="w-full mb-4">
              <TabsTrigger value="pai" className="flex-1">Responsavel</TabsTrigger>
              <TabsTrigger value="filho" className="flex-1">Crianca</TabsTrigger>
            </TabsList>

            <TabsContent value="pai">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Input
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Input
                    type="password"
                    placeholder="Senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? <Spinner className="mr-2" /> : null}
                  Entrar como Responsavel
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="filho">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Input
                    type="text"
                    placeholder="Seu nome de usuario"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Input
                    type="password"
                    placeholder="Senha secreta"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90" disabled={isLoading}>
                  {isLoading ? <Spinner className="mr-2" /> : null}
                  Entrar como Crianca
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="mt-4 text-center">
            <Button variant="link" className="text-sm text-muted-foreground">
              Esqueci minha senha
            </Button>
          </div>

          <div className="mt-4 pt-4 border-t text-center">
            <p className="text-sm text-muted-foreground mb-2">Ainda nao tem conta?</p>
            <Button variant="outline" className="w-full">
              Criar conta gratuita
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Demo hint */}
      <p className="text-xs text-muted-foreground mt-4 text-center">
        Prototipo - Use qualquer email/senha para entrar
      </p>
    </div>
  )
}
