import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ArticleForm } from '../src/components/ArticleForm'

describe('ArticleForm — validación', () => {
  test('muestra errores al enviar el formulario vacío', async () => {
    const user = userEvent.setup()
    render(<ArticleForm onSubmit={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /guardar/i }))

    // Los mensajes de error se muestran con role="alert"
    const alerts = screen.getAllByRole('alert')
    expect(alerts.length).toBeGreaterThan(0)
  })

  test('no llama a onSubmit si hay errores de validación', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<ArticleForm onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: /guardar/i }))

    expect(onSubmit).not.toHaveBeenCalled()
  })

  test('llama a onSubmit con los datos correctos si todo es válido', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<ArticleForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Título'), 'Título válido del artículo')
    await user.type(screen.getByLabelText('Contenido'), 'Contenido suficientemente largo para pasar la validación.')
    await user.type(screen.getByLabelText('Autor'), 'Ana García')
    await user.click(screen.getByRole('button', { name: /guardar/i }))

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Título válido del artículo',
        author: 'Ana García',
      })
    )
  })

  test('el error del título desaparece al escribir', async () => {
    const user = userEvent.setup()
    render(<ArticleForm onSubmit={vi.fn()} />)

    // Primero provoca el error
    await user.click(screen.getByRole('button', { name: /guardar/i }))
    expect(screen.getByText(/al menos 3 caracteres/i)).toBeInTheDocument()

    // Luego escribe en el campo y el error desaparece
    await user.type(screen.getByLabelText('Título'), 'Título válido')
    // TODO: verifica que el error desaparece
  })
})
