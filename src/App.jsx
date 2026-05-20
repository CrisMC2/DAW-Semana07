import { useState, useMemo, useCallback } from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import { AuthProvider } from './contexts/AuthContext'
import { useFetch } from './hooks/useFetch'
import { useFavorites } from './hooks/useFavorites'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import FilterTabs from './components/FilterTabs'
import StatsBar from './components/StatsBar'
import PostCard from './components/PostCard'
import PostModal from './components/PostModal'
import PostForm from './components/PostForm'
import SkeletonCard from './components/SkeletonCard'

function Dashboard() {
  const { data: posts, loading, error, refetch } = useFetch(
    'https://jsonplaceholder.typicode.com/posts'
  )
  const { favorites, toggle, isFavorite } = useFavorites()

  const [query, setQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [selectedPost, setSelectedPost] = useState(null)
  const [localPosts, setLocalPosts] = useState([])

  const allPosts = useMemo(() => {
    if (!posts) return []
    return [...localPosts, ...posts]
  }, [posts, localPosts])

  // useMemo: solo recalcula cuando query, allPosts o activeTab cambian
  const filteredPosts = useMemo(() => {
    let result = allPosts
    if (activeTab === 'favorites') {
      result = result.filter(p => isFavorite(p.id))
    }
    if (!query.trim()) return result
    const q = query.toLowerCase()
    return result.filter(p => p.title.toLowerCase().includes(q))
  }, [allPosts, query, activeTab, isFavorite])

  // useCallback: referencia estable para evitar re-renders de SearchBar
  const handleSearch = useCallback(val => setQuery(val), [])
  const handleClear = useCallback(() => setQuery(''), [])
  const handleSelect = useCallback(post => setSelectedPost(post), [])
  const handleToggleFav = useCallback(id => toggle(id), [toggle])

  const handlePostCreated = useCallback(newPost => {
    setLocalPosts(prev => [newPost, ...prev])
  }, [])

  return (
    <div className="app-layout">
      <Navbar favCount={favorites.length} />

      <main className="main-content">
        <div className="sidebar">
          <PostForm onCreated={handlePostCreated} />
        </div>

        <div className="feed">
          <StatsBar posts={allPosts} favorites={favorites} />

          <SearchBar
            value={query}
            onChange={handleSearch}
            onClear={handleClear}
            total={allPosts.length}
            filtered={filteredPosts.length}
          />

          <FilterTabs
            active={activeTab}
            onChange={setActiveTab}
            favCount={favorites.length}
          />

          {error && (
            <div className="error-banner">
              ⚠️ Error: {error}
              <button className="btn-link" onClick={refetch}>Reintentar</button>
            </div>
          )}

          <div className="posts-grid">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
              : filteredPosts.length === 0
              ? (
                <div className="empty-state">
                  <span className="empty-icon">📭</span>
                  <p>No se encontraron posts</p>
                </div>
              )
              : filteredPosts.map(post => (
                <PostCard
                  key={post.id}
                  post={post}
                  isFavorite={isFavorite(post.id)}
                  onToggleFav={handleToggleFav}
                  onSelect={handleSelect}
                />
              ))
            }
          </div>
        </div>
      </main>

      {selectedPost && (
        <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
      )}
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Dashboard />
      </AuthProvider>
    </ThemeProvider>
  )
}
