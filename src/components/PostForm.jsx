import { useCallback } from 'react'
import { useForm } from '../hooks/useForm'
import { useAuth } from '../contexts/AuthContext'

const INITIAL = { title: '', body: '' }

function validate(values) {
  const errors = {}
  if (!values.title?.trim()) errors.title = 'El título es obligatorio'
  else if (values.title.length < 5) errors.title = 'Mínimo 5 caracteres'
  if (!values.body?.trim()) errors.body = 'El contenido es obligatorio'
  else if (values.body.length < 10) errors.body = 'Mínimo 10 caracteres'
  return errors
}

export default function PostForm({ onCreated }) {
  const { user } = useAuth()
  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit } =
    useForm(INITIAL, validate)

  const submitHandler = useCallback(async () => {
    await handleSubmit(async data => {
      // Simulamos POST a la API
      const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, userId: user?.id ?? 1 }),
      })
      const created = await res.json()
      onCreated?.(created)
    })
  }, [handleSubmit, user, onCreated])

  if (!user) {
    return (
      <div className="form-card form-locked">
        <span>🔒 Inicia sesión para crear un post</span>
      </div>
    )
  }

  return (
    <div className="form-card">
      <h3 className="form-title">✏️ Nuevo Post</h3>

      <div className="form-group">
        <label className="form-label">Título</label>
        <input
          className={`form-input ${touched.title && errors.title ? 'input-error' : ''}`}
          type="text"
          value={values.title || ''}
          onChange={e => handleChange('title', e.target.value)}
          onBlur={() => handleBlur('title')}
          placeholder="Escribe un título..."
        />
        {touched.title && errors.title && (
          <span className="form-error">{errors.title}</span>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Contenido</label>
        <textarea
          className={`form-textarea ${touched.body && errors.body ? 'input-error' : ''}`}
          value={values.body || ''}
          onChange={e => handleChange('body', e.target.value)}
          onBlur={() => handleBlur('body')}
          placeholder="Escribe el contenido..."
          rows={4}
        />
        {touched.body && errors.body && (
          <span className="form-error">{errors.body}</span>
        )}
      </div>

      <button
        className="btn-primary"
        onClick={submitHandler}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Publicando...' : 'Publicar Post'}
      </button>
    </div>
  )
}
