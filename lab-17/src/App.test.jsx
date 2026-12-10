import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { App } from './App'
import { server } from '../tests/server'
import { expectNoAxeViolations } from '../tests/axe'

describe('App', () => {
  it('показує завантаження, а потім усі 12 книжок', async () => {
    render(<App />)

    expect(screen.getByText('Завантажуємо книжки…')).toBeInTheDocument()

    const articles = await screen.findAllByRole('article')

    expect(articles).toHaveLength(12)
  })

  it('фільтрує книжки за пошуковим запитом', async () => {
    const user = userEvent.setup()

    render(<App />)

    await screen.findAllByRole('article')

    const search = screen.getByRole('searchbox', {
      name: 'Пошук за назвою або автором',
    })

    await user.type(search, 'Космос')

    expect(
      await screen.findByRole('article', { name: 'Космос' }),
    ).toBeInTheDocument()

    expect(screen.getAllByRole('article')).toHaveLength(1)
  })

  it('фільтрує книжки за жанром', async () => {
    const user = userEvent.setup()

    render(<App />)

    await screen.findAllByRole('article')

    const genre = screen.getByRole('combobox', { name: 'Жанр' })

    await user.selectOptions(genre, 'Наука')

    expect(await screen.findAllByRole('article')).toHaveLength(3)
  })

  it('змінює кількість обраних книжок у шапці', async () => {
    const user = userEvent.setup()

    render(<App />)

    const articles = await screen.findAllByRole('article')

    expect(screen.getByText('Обране: 0')).toBeInTheDocument()

    const firstArticle = articles[0]

    await user.click(
      within(firstArticle).getByRole('button', { name: 'В обране' }),
    )

    expect(screen.getByText('Обране: 1')).toBeInTheDocument()
  })

  it('показує помилку сервера та дозволяє повторити завантаження', async () => {
    const user = userEvent.setup()

    server.use(
      http.get('/api/books', () => new HttpResponse(null, { status: 500 }), {
        once: true,
      }),
    )

    render(<App />)

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Не вдалося завантажити книжки',
    )

    await user.click(screen.getByRole('button', { name: 'Спробувати ще' }))

    expect(await screen.findAllByRole('article')).toHaveLength(12)
  })

  it('не має порушень доступності після завантаження книжок', async () => {
    const { container } = render(<App />)

    await screen.findAllByRole('article')

    await expectNoAxeViolations(container)
  })
})
