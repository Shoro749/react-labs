import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SuggestionForm } from './SuggestionForm'
import { expectNoAxeViolations } from '../../tests/axe'

describe('SuggestionForm', () => {
  it('позначає всі порожні поля як невалідні та показує їхні помилки', async () => {
    const user = userEvent.setup()

    render(<SuggestionForm onSubmit={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    const title = screen.getByLabelText('Назва')
    const author = screen.getByLabelText('Автор')
    const email = screen.getByLabelText('Ваш email')

    expect(title).toBeInvalid()
    expect(author).toBeInvalid()
    expect(email).toBeInvalid()

    expect(title).toHaveAccessibleDescription('Вкажіть назву книжки')
    expect(author).toHaveAccessibleDescription('Вкажіть автора')
    expect(email).toHaveAccessibleDescription('Вкажіть email')
  })

  it('не надсилає форму, якщо не заповнено автора', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)

    render(<SuggestionForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Назва'), 'The Hobbit')
    await user.type(screen.getByLabelText('Ваш email'), 'test@mail.com')

    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Автор')).toBeInvalid()
  })

  it('надсилає заповнені дані та показує подяку', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)

    render(<SuggestionForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Назва'), 'The Hobbit')
    await user.type(screen.getByLabelText('Автор'), 'J.R.R. Tolkien')
    await user.type(screen.getByLabelText('Ваш email'), 'test@mail.com')

    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit).toHaveBeenCalledWith({
      title: 'The Hobbit',
      author: 'J.R.R. Tolkien',
      email: 'test@mail.com',
    })

    expect(await screen.findByRole('status')).toHaveTextContent('Дякуємо!')
  })

  it('не має порушень доступності, коли показані помилки', async () => {
    const user = userEvent.setup()

    const { container } = render(<SuggestionForm onSubmit={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    await expectNoAxeViolations(container)
  })
})
