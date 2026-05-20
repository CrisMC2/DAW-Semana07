import { useTheme } from '../contexts/ThemeContext'
import { useAuth } from '../contexts/AuthContext'

export default function Navbar({ favCount }) {
  const { theme, toggleTheme } = useTheme()
  const { user, login, logout } = useAuth()

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">{'</>'}</span>
        <span className="brand-name">DevBlog</span>
        <span className="brand-badge">Dashboard</span>
      </div>

      <div className="navbar-actions">
        {favCount > 0 && (
          <span className="fav-badge">
            ★ {favCount}
          </span>
        )}

        <button className="btn-icon" onClick={toggleTheme} title="Cambiar tema">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        {user ? (
          <div className="user-info">
            <img src={user.avatar} alt={user.name} className="avatar" />
            <span className="user-name">{user.username}</span>
            <button className="btn-outline btn-sm" onClick={logout}>
              Salir
            </button>
          </div>
        ) : (
          <button className="btn-primary btn-sm" onClick={login}>
            Entrar
          </button>
        )}
      </div>
    </nav>
  )
}
