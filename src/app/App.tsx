// Root component — composes all providers and the router
import { Providers } from './providers'
import { AppRouter } from './router'

export function App() {
  return (
    <Providers>
      <AppRouter />
    </Providers>
  )
}
