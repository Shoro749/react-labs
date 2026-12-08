// Хуки даних вкладки TanStack Query: useQuery і useMutation (§4.6, §4.7).
// Що повертає кожен хук, описано в useApi.js.
//
// Стартовий проєкт: заготовки. Кожна повертає помилку, тож сторінки цієї
// вкладки показують «Не вдалося завантажити дані» з її повідомленням.

import { useQuery } from '@tanstack/react-query'
import {
  moviesQuery,
  movieQuery,
  movieSessionsQuery,
  daySessionsQuery,
  sessionQuery,
  ticketsQuery,
} from './queries.js'
import { useUser } from '../auth/session.js'

export function useMovies() {
  return useQuery(moviesQuery())
}

export function useMovie(movieId) {
  return useQuery(movieQuery(movieId))
}

export function useMovieSessions(movieId) {
  return useQuery(movieSessionsQuery(movieId))
}

export function useDaySessions(day) {
  return useQuery(daySessionsQuery(day))
}

export function useTickets() {
  const user = useUser()
  return useQuery(ticketsQuery(user?.email))
}

export function useBooking(sessionId) {
  return {
    session: useQuery(sessionQuery(sessionId)),

    // Бронювання реалізуємо в §4.7.
    book: {
      mutate: () => {},
      isPending: false,
      isError: false,
      error: null,
    },
  }
}