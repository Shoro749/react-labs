import { describe, expect, it } from 'vitest'
import { filterBooks } from './filterBooks'

const books = [
  {
    id: '1',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    year: 1937,
    genre: 'fantasy',
  },
  {
    id: '2',
    title: 'Cosmos',
    author: 'Carl Sagan',
    year: 1980,
    genre: 'science',
  },
  {
    id: '3',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    year: 1988,
    genre: 'science',
  },
  {
    id: '4',
    title: 'The Little Prince',
    author: 'Antoine de Saint-Exupéry',
    year: 1943,
    genre: 'novel',
  },
]

describe('filterBooks', () => {
  it('знаходить книжку за частиною назви', () => {
    const result = filterBooks(books, 'Hob', 'all')

    expect(result.map((book) => book.title)).toEqual(['The Hobbit'])
  })

  it('знаходить книжку за частиною імені автора', () => {
    const result = filterBooks(books, 'Sagan', 'all')

    expect(result.map((book) => book.title)).toEqual(['Cosmos'])
  })

  it('не залежить від регістру пошукового запиту', () => {
    const result = filterBooks(books, 'COSMOS', 'all')

    expect(result.map((book) => book.title)).toEqual(['Cosmos'])
  })

  it('залишає книжки лише обраного жанру', () => {
    const result = filterBooks(books, '', 'science')

    expect(result.map((book) => book.title)).toEqual([
      'Cosmos',
      'A Brief History of Time',
    ])
  })

  it('одночасно застосовує пошук і жанр', () => {
    const result = filterBooks(books, 'History', 'science')

    expect(result.map((book) => book.title)).toEqual([
      'A Brief History of Time',
    ])
  })

  it('повертає всі книжки для порожнього пошуку та жанру all', () => {
    const result = filterBooks(books, '', 'all')

    expect(result.map((book) => book.title)).toEqual(
      books.map((book) => book.title),
    )
  })
})
