import { useRef, useEffect } from 'react'

export default function SearchBar({ value, onChange, onClear, total, filtered }) {
  // useRef: foco automático sin causar re-render
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <div className="search-container">
      <div className="search-input-wrap">
        <span className="search-icon">🔍</span>
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="Buscar posts por título..."
          value={value}
          onChange={e => onChange(e.target.value)}
        />
        {value && (
          <button className="search-clear" onClick={onClear} title="Limpiar">
            ✕
          </button>
        )}
      </div>
      <span className="search-meta">
        {value ? `${filtered} de ${total} posts` : `${total} posts en total`}
      </span>
    </div>
  )
}
