# 06 — Interacciones: userEvent y Formularios

## Objetivo

Testear interacciones del usuario: clicks, escritura en inputs, envío de formularios y navegación con teclado. Entender la diferencia entre `userEvent` y `fireEvent`.

## userEvent vs fireEvent

```js
// fireEvent — simula el evento DOM directamente (bajo nivel)
fireEvent.click(button)
fireEvent.change(input, { target: { value: 'hola' } })

// userEvent — simula el comportamiento real del usuario (alto nivel)
await userEvent.click(button)     // dispara focus, mousedown, mouseup, click...
await userEvent.type(input, 'hola') // tecla a tecla, dispara keydown, keypress, keyup...
```

**Usa siempre `userEvent`**. Es más realista y caza más bugs. `fireEvent` solo para casos muy específicos donde userEvent no funciona.

## Tareas

### Tarea 1 — Click y callbacks (`tests/ArticleCard.interactions.test.jsx`)
```js
test('llama a onRead con el id correcto al hacer click', async () => {
  const user = userEvent.setup()
  const onRead = vi.fn()

  render(<ArticleCard id={42} title="Test" onRead={onRead} ... />)
  await user.click(screen.getByRole('button', { name: /leer/i }))

  expect(onRead).toHaveBeenCalledWith(42)
  expect(onRead).toHaveBeenCalledTimes(1)
})
```

### Tarea 2 — Formulario completo (`tests/LoginForm.interactions.test.jsx`)
Testea el flujo completo de login:
1. El usuario escribe en el campo email
2. El usuario escribe la contraseña
3. El usuario hace click en "Iniciar sesión"
4. Se llama a `onSubmit` con `{ email, password }`

```js
const user = userEvent.setup()
await user.type(screen.getByLabelText('Email'), 'ana@test.com')
await user.type(screen.getByLabelText('Contraseña'), 'password123')
await user.click(screen.getByRole('button', { name: /iniciar sesión/i }))
expect(onSubmit).toHaveBeenCalledWith({ email: 'ana@test.com', password: 'password123' })
```

### Tarea 3 — Validación de formulario (`tests/ArticleForm.test.jsx`)
Dado un formulario con validación:
- Verifica que al enviar vacío aparecen mensajes de error
- Verifica que los errores desaparecen al escribir datos válidos
- Verifica que `onSubmit` NO se llama si hay errores

### Tarea 4 — Teclado (`tests/keyboard.test.jsx`)
- Tab navega entre campos en el orden correcto
- Enter en un input de texto no envía el formulario (a menos que sea el único)
- Escape cierra un modal

## Estructura esperada

```
06-frontend-interactions/
├── src/
│   └── components/
│       ├── ArticleCard.jsx  ← del ejercicio anterior
│       ├── ArticleForm.jsx  ← nuevo, con validación
│       ├── LoginForm.jsx    ← del ejercicio anterior
│       └── Modal.jsx        ← nuevo
├── tests/
│   ├── ArticleCard.interactions.test.jsx
│   ├── LoginForm.interactions.test.jsx
│   ├── ArticleForm.test.jsx
│   └── keyboard.test.jsx
├── vite.config.js
└── package.json
```

## Criterios de evaluación

- [ ] Todos los tests de interacción usan `userEvent`, no `fireEvent`
- [ ] `onSubmit` se testea verificando que recibe los datos correctos
- [ ] Los mensajes de error se testean verificando que aparecen/desaparecen
- [ ] Los tests no acceden al estado interno del componente (no hay `.state`, no hay refs)
