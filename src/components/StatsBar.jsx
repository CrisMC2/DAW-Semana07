import { useMemo } from 'react'

export default function StatsBar({ posts, favorites }) {
  const stats = useMemo(() => {
    if (!posts?.length) return { total: 0, users: 0, favs: 0, avgLen: 0 }
    const users = new Set(posts.map(p => p.userId)).size
    const avgLen = Math.round(posts.reduce((acc, p) => acc + p.body.length, 0) / posts.length)
    return { total: posts.length, users, favs: favorites.length, avgLen }
  }, [posts, favorites])

  return (
    <div className="stats-bar">
      <div className="stat-item">
        <span className="stat-value">{stats.total}</span>
        <span className="stat-label">Posts</span>
      </div>
      <div className="stat-item">
        <span className="stat-value">{stats.users}</span>
        <span className="stat-label">Autores</span>
      </div>
      <div className="stat-item">
        <span className="stat-value">{stats.favs}</span>
        <span className="stat-label">Favoritos</span>
      </div>
      <div className="stat-item">
        <span className="stat-value">{stats.avgLen}</span>
        <span className="stat-label">Chars promedio</span>
      </div>
    </div>
  )
}
