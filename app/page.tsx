import { AuthProvider } from '@/contexts/auth-context'
import { AppShell } from '@/components/app-shell'

export default function Home() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  )
}
