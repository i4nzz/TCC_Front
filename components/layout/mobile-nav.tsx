'use client'

import { Home, CheckSquare, Gift, PiggyBank, User } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MobileNavProps {
  activeTab: string
  onTabChange: (tab: string) => void
  userRole: 'pai' | 'filho'
}

export function MobileNav({ activeTab, onTabChange, userRole }: MobileNavProps) {
  const tabs = userRole === 'pai' 
    ? [
        { id: 'home', label: 'Inicio', icon: Home },
        { id: 'tarefas', label: 'Tarefas', icon: CheckSquare },
        { id: 'recompensas', label: 'Premios', icon: Gift },
        { id: 'financas', label: 'Financas', icon: PiggyBank },
        { id: 'perfil', label: 'Perfil', icon: User },
      ]
    : [
        { id: 'home', label: 'Inicio', icon: Home },
        { id: 'tarefas', label: 'Missoes', icon: CheckSquare },
        { id: 'recompensas', label: 'Premios', icon: Gift },
        { id: 'financas', label: 'Cofrinho', icon: PiggyBank },
        { id: 'perfil', label: 'Eu', icon: User },
      ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border safe-area-bottom">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-col items-center justify-center flex-1 h-full transition-colors",
                isActive 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className={cn(
                "w-5 h-5 mb-1 transition-transform",
                isActive && "scale-110"
              )} />
              <span className={cn(
                "text-xs font-medium",
                isActive && "font-semibold"
              )}>
                {tab.label}
              </span>
              {isActive && (
                <div className="absolute bottom-0 w-12 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
