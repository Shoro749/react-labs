import AccountLayout from '../routes/account/AccountLayout.jsx'
import ProfilePage from '../routes/account/ProfilePage.jsx'
import LoginPage from '../routes/login/LoginPage.jsx'
import MoviePage from '../routes/movie/MoviePage.jsx'
import MoviesPage from '../routes/movies/MoviesPage.jsx'
import SchedulePage from '../routes/schedule/SchedulePage.jsx'
import HydrateFallback from '../shared/components/HydrateFallback.jsx'
import NotFoundPage from '../shared/components/NotFoundPage.jsx'
import { guestOnly, requireUser } from './authMiddleware.js'
import RootLayout from './RootLayout.jsx'

import { inLoaderTab } from '../shared/api/loaders.js'
import {
  moviesLoader,
  movieLoader,
  scheduleLoader,
  ticketsLoader,
  bookingLoader,
  bookingAction,
} from '../shared/api/loaders.js'

export const routes = [
  {
    path: '/',
    Component: RootLayout,
    HydrateFallback,
    children: [
      {
        index: true,
        Component: MoviesPage,
        loader: inLoaderTab(moviesLoader),
      },
      {
        path: 'movies/:movieId',
        Component: MoviePage,
        loader: inLoaderTab(movieLoader),
      },
      {
        path: 'schedule',
        Component: SchedulePage,
        loader: inLoaderTab(scheduleLoader),
      },
      {
        path: 'login',
        middleware: [guestOnly],
        Component: LoginPage,
      },
      {
        middleware: [requireUser],
        children: [
          {
            path: 'booking/:sessionId',
            loader: inLoaderTab(bookingLoader),
            action: bookingAction,
            lazy: {
              Component: async () =>
                (await import('../routes/booking/BookingPage.jsx')).default,
            },
          },
          {
            path: 'account',
            Component: AccountLayout,
            children: [
              {
                index: true,
                Component: ProfilePage,
              },
              {
                path: 'tickets',
                loader: inLoaderTab(ticketsLoader),
                lazy: {
                  Component: async () =>
                    (await import('../routes/account/TicketsPage.jsx')).default,
                },
              },
            ],
          },
        ],
      },
      {
        path: '*',
        Component: NotFoundPage,
      },
    ],
  },
]
