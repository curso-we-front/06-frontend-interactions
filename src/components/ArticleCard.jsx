// Tarea 1: Componente para testear con RTL

export function ArticleCard({ id, title, author, published, tags = [], onRead }) {
  return (
    <article>
      <h2>{title}</h2>
      <p>Por <span>{author}</span></p>

      {!published && (
        <span role="status" aria-label="estado">Borrador</span>
      )}

      {tags.length > 0 && (
        <ul aria-label="tags">
          {tags.map(tag => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}

      <button onClick={() => onRead(id)}>
        Leer artículo
      </button>
    </article>
  )
}
