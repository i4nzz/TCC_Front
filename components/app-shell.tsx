'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { LoginScreen } from '@/components/auth/login-screen'
import { MobileNav } from '@/components/layout/mobile-nav'
import { MobileHeader } from '@/components/layout/mobile-header'
import { ParentDashboard } from '@/components/dashboard/parent-dashboard'
import { ChildDashboard } from '@/components/dashboard/child-dashboard'
import { TaskList } from '@/components/tasks/task-list'
import { TaskForm } from '@/components/tasks/task-form'
import { RewardsList } from '@/components/rewards/rewards-list'
import { FinanceDashboard } from '@/components/finance/finance-dashboard'
import { ProfileScreen } from '@/components/profile/profile-screen'
import { mockFilhos } from '@/lib/mock-data'

export function AppShell() {
  const { isAuthenticated, user, selectedFilhoId, setSelectedFilhoId } = useAuth()
  const [activeTab, setActiveTab] = useState('home')
  const [showTaskForm, setShowTaskForm] = useState(false)

  // If not authenticated, show login
  if (!isAuthenticated) {
    return <LoginScreen />
  }

  const userRole = user?.role || 'pai'
  const currentFilhoId = userRole === 'filho' 
    ? (user as { id: number })?.id 
    : selectedFilhoId || mockFilhos[0]?.id

  const currentFilho = mockFilhos.find(f => f.id === currentFilhoId)

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return userRole === 'pai' ? (
          <ParentDashboard 
            onNavigate={setActiveTab} 
            onSelectFilho={setSelectedFilhoId}
          />
        ) : (
          <ChildDashboard 
            filhoId={currentFilhoId || 1} 
            onNavigate={setActiveTab}
          />
        )
      
      case 'tarefas':
        return (
          <TaskList 
            filhoId={userRole === 'pai' ? selectedFilhoId || undefined : currentFilhoId}
            userRole={userRole}
            onAddTask={() => setShowTaskForm(true)}
          />
        )
      
      case 'recompensas':
        return (
          <RewardsList 
            filhoId={currentFilhoId}
            userRole={userRole}
          />
        )
      
      case 'financas':
        return (
          <FinanceDashboard 
            filhoId={currentFilhoId || 1}
            userRole={userRole}
          />
        )
      
      case 'perfil':
        return (
          <ProfileScreen 
            filhoId={currentFilhoId}
            userRole={userRole}
          />
        )
      
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Container */}
      <div className="max-w-lg mx-auto min-h-screen flex flex-col bg-background shadow-xl">
        {/* Header */}
        <MobileHeader 
          title="TarefaKids"
          showPoints={userRole === 'filho'}
          points={currentFilho?.pontuacaoTotal || 0}
        />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto px-4 py-4">
          {renderContent()}
        </main>

        {/* Bottom Navigation */}
        <MobileNav 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          userRole={userRole}
        />

        {/* Task Form Dialog */}
        <TaskForm 
          open={showTaskForm}
          onOpenChange={setShowTaskForm}
          onSubmit={(data) => {
            console.log('Nova tarefa:', data)
            setShowTaskForm(false)
          }}
        />
      </div>
    </div>
  )
}
