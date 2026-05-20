import { useReducer, useEffect, useCallback } from 'react'

function favoritesReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE':
      return state.includes(action.id)
        ? state.filter(id => id !== action.id)
        : [...state, action.id]
    case 'CLEAR':
      return []
    case 'INIT':
      return action.payload
    default:
      return state
  }
}

export function useFavorites() {
  const [favorites, dispatch] = useReducer(favoritesReducer, [], () => {
    try {
      return JSON.parse(localStorage.getItem('devblog-favorites')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('devblog-favorites', JSON.stringify(favorites))
  }, [favorites])

  const toggle = useCallback(id => dispatch({ type: 'TOGGLE', id }), [])
  const clear = useCallback(() => dispatch({ type: 'CLEAR' }), [])
  const isFavorite = useCallback(id => favorites.includes(id), [favorites])

  return { favorites, toggle, clear, isFavorite }
}
