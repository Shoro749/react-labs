import { queryOptions } from '@tanstack/react-query'
import { fetchClient } from './fetchClient.js'

export function moviesQuery() {
  return queryOptions({
    queryKey: ['movies'],
    queryFn: ({ signal }) => fetchClient.get('/movies', { signal }),
  })
}

export function movieQuery(movieId) {
  return queryOptions({
    queryKey: ['movies', movieId],
    queryFn: ({ signal }) => fetchClient.get(`/movies/${movieId}`, { signal }),
  })
}

export function movieSessionsQuery(movieId) {
  return queryOptions({
    queryKey: ['sessions', { movieId }],
    queryFn: ({ signal }) =>
      fetchClient.get(`/sessions?movieId=${movieId}`, { signal }),
  })
}

export function daySessionsQuery(day) {
  return queryOptions({
    queryKey: ['sessions', { day }],
    queryFn: ({ signal }) =>
      fetchClient.get(`/sessions?day=${day}`, { signal }),
  })
}

export function sessionQuery(sessionId) {
  return queryOptions({
    queryKey: ['sessions', sessionId],
    queryFn: ({ signal }) =>
      fetchClient.get(`/sessions/${sessionId}`, { signal }),

    staleTime: 0,
  })
}

export function ticketsQuery(email) {
  return queryOptions({
    queryKey: ['tickets', email],
    queryFn: ({ signal }) => fetchClient.get('/tickets', { signal }),
    enabled: Boolean(email),
  })
}
