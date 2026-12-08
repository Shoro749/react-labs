import { QueryClient } from '@tanstack/react-query'
import { HttpError } from '../shared/api/HttpError'

// Клієнт TanStack Query: у ньому зберігається кеш даних з сервера (§4.6).
// createQueryClient() викликають App.jsx і тести, тож кожен тест отримує
// новий клієнт із вашими налаштуваннями.
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        
        retry: (failureCount, error) =>
          error instanceof HttpError &&
          (error.status === 0 || error.status >= 500) &&
          failureCount < 2,
      },
    },
  })
}
