import { useEffect, useRef } from 'react'
import { useFetch } from '../hooks/useFetch'

export default function PostModal({ post, onClose }) {
  const overlayRef = useRef(null)
  const { data: comments, loading } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${post.id}/comments`
  )

  // Cerrar con Escape
  useEffect(() => {
    const handleKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const handleOverlayClick = e => {
    if (e.target === overlayRef.current) onClose()
  }

  return (
    <div className="modal-overlay" ref={overlayRef} onClick={handleOverlayClick}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-header">
          <span className="post-id">Post #{post.id}</span>
          <span className="user-chip">
            <span className="user-dot" /> Usuario {post.userId}
          </span>
        </div>

        <h2 className="modal-title">{post.title}</h2>
        <p className="modal-body">{post.body}</p>

        <div className="modal-comments">
          <h4 className="comments-heading">
            💬 Comentarios {!loading && comments && `(${comments.length})`}
          </h4>

          {loading ? (
            <div className="comments-loading">Cargando comentarios...</div>
          ) : (
            <ul className="comments-list">
              {comments?.map(c => (
                <li key={c.id} className="comment-item">
                  <span className="comment-author">{c.email}</span>
                  <p className="comment-body">{c.body}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
