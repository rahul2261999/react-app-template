// Provides TanStack QueryClient to the component tree
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@/infrastructure/api/query-client'

export function QueryProvider({ children }: { children: React.ReactNode }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
