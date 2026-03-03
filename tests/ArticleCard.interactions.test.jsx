import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ArticleCard } from '../src/components/ArticleCard'

const defaultProps = {
  id: 42,
  title: 'Introducción a Testing',
  author: 'Ana García',
  published: true,
  tags: ['testing'],
  onRead: () => {},
}

describe('ArticleCard — interacciones', () => {
  test('llama a onRead con el id correcto al hacer click', async () => {
    const user = userEvent.setup()
    const onRead = vi.fn()

    render(<ArticleCard {...defaultProps} onRead={onRead} />)
    await user.click(screen.getByRole('button', { name: /leer/i }))

    expect(onRead).toHaveBeenCalledWith(42)
    expect(onRead).toHaveBeenCalledTimes(1)
  })

  test('no llama a onRead si no se ha hecho click', () => {
    const onRead = vi.fn()
    render(<ArticleCard {...defaultProps} onRead={onRead} />)
    expect(onRead).not.toHaveBeenCalled()
  })

  test('cada click llama a onRead una vez', async () => {
    const user = userEvent.setup()
    const onRead = vi.fn()

    render(<ArticleCard {...defaultProps} onRead={onRead} />)
    const button = screen.getByRole('button', { name: /leer/i })

    await user.click(button)
    await user.click(button)
    await user.click(button)

    expect(onRead).toHaveBeenCalledTimes(3)
  })
})
