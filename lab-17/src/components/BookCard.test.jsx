import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BookCard } from './BookCard'

const book = {
  id: 'hobbit',
  title: 'The Hobbit',
  author: 'J.R.R. Tolkien',
  year: 1937,
  genre: 'fantasy',
}

describe('BookCard', () => {
  it('показує назву книжки як заголовок', () => {
    render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(
      screen.getByRole('heading', { name: 'The Hobbit' }),
    ).toBeInTheDocument()
  })

  it('показує автора та рік видання', () => {
    render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(screen.getByText('J.R.R. Tolkien, 1937')).toBeInTheDocument()
  })

  it('відображає правильний стан кнопки обраного', () => {
    const { rerender } = render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(
      screen.getByRole('button', {
        name: 'В обране',
        pressed: false,
      }),
    ).toBeInTheDocument()

    rerender(
      <BookCard book={book} isFavorite={true} onToggleFavorite={vi.fn()} />,
    )

    expect(
      screen.getByRole('button', {
        name: 'В обране',
        pressed: true,
      }),
    ).toBeInTheDocument()
  })

  it('викликає onToggleFavorite з id книжки після натискання', async () => {
    const user = userEvent.setup()
    const onToggleFavorite = vi.fn()

    render(
      <BookCard
        book={book}
        isFavorite={false}
        onToggleFavorite={onToggleFavorite}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'В обране' }))

    expect(onToggleFavorite).toHaveBeenCalledTimes(1)
    expect(onToggleFavorite).toHaveBeenCalledWith('hobbit')
  })
})
