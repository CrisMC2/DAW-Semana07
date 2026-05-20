import { memo } from 'react'

const PostCard = memo(function PostCard({ post, isFavorite, onToggleFav, onSelect }) {
  return (
    <div className={`post-card ${isFavorite ? 'is-favorite' : ''}`}>
      <div className="post-card-header">
        <span className="post-id">#{post.id}</span>
        <button
          className={`btn-fav ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFav(post.id)}
          title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>

      <h3 className="post-title" onClick={() => onSelect(post)}>
        {post.title}
      </h3>

      <p className="post-body">{post.body}</p>

      <div className="post-card-footer">
        <span className="user-chip">
          <span className="user-dot" />
          Usuario {post.userId}
        </span>
        <button className="btn-link" onClick={() => onSelect(post)}>
          Ver más →
        </button>
      </div>
    </div>
  )
})

export default PostCard
