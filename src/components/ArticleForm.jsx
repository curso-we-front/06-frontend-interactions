import { useState } from 'react'

export function ArticleForm({ onSubmit }) {
  const [values, setValues] = useState({ title: '', content: '', author: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!values.title || values.title.length < 3) {
      newErrors.title = 'El título debe tener al menos 3 caracteres'
    }
    if (!values.content || values.content.length < 10) {
      newErrors.content = 'El contenido debe tener al menos 10 caracteres'
    }
    if (!values.author) {
      newErrors.author = 'El autor es requerido'
    }
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setErrors({})
    onSubmit(values)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues(prev => ({ ...prev, [name]: value }))
    // Limpia el error del campo al escribir
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-label="formulario de artículo">
      <div>
        <label htmlFor="title">Título</label>
        <input id="title" name="title" value={values.title} onChange={handleChange} />
        {errors.title && <span role="alert">{errors.title}</span>}
      </div>

      <div>
        <label htmlFor="content">Contenido</label>
        <textarea id="content" name="content" value={values.content} onChange={handleChange} />
        {errors.content && <span role="alert">{errors.content}</span>}
      </div>

      <div>
        <label htmlFor="author">Autor</label>
        <input id="author" name="author" value={values.author} onChange={handleChange} />
        {errors.author && <span role="alert">{errors.author}</span>}
      </div>

      <button type="submit">Guardar artículo</button>
    </form>
  )
}
