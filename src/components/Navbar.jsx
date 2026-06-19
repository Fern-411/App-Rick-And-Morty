import { Link, NavLink } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'

export default function Navbar() {
  const { favorites } = useFavorites()

  return (
    <header className="navbar">
      <Link to="/" className="brand" aria-label="Ir a la página principal">
        <img src="/portal.svg" alt="" width="32" height="32" aria-hidden="true" />
        <span>Rick and Morty</span>
      </Link>
      
      <nav aria-label="Navegación principal">
        <NavLink to="/" end>
          Personajes
        </NavLink>
        <NavLink to="/favoritos">
          Favoritos
          {favorites.length > 0 && (
            <span className="badge" aria-label={`${favorites.length} favoritos guardados`}>
              {favorites.length}
            </span>
          )}
        </NavLink>
      </nav>
    </header>
  )
}