import { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react'

const FavoritesContext = createContext()
const STORAGE_KEY = 'rm-favorites'

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  // Sincronización entre pestañas del navegador
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === STORAGE_KEY) {
        setFavorites(JSON.parse(e.newValue) || []);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  // useCallback evita que estas funciones se recreen en cada render
  const toggleFavorite = useCallback((character) => {
    setFavorites((prev) => {
      const exists = prev.some((c) => c.id === character.id)
      if (exists) {
        return prev.filter((c) => c.id !== character.id)
      }
      return [...prev, character]
    })
  }, [])

  const isFavorite = useCallback((id) => {
    return favorites.some((c) => c.id === id)
  }, [favorites])

  // useMemo evita que el provider fuerce renders innecesarios a sus hijos
  const contextValue = useMemo(() => ({
    favorites,
    toggleFavorite,
    isFavorite
  }), [favorites, toggleFavorite, isFavorite])

  return (
    <FavoritesContext.Provider value={contextValue}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}