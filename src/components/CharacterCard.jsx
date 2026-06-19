import { memo } from 'react'
import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'

const statusColor = {
  Alive: '#55cc44',
  Dead: '#d63d2e',
  unknown: '#9e9e9e',
}

function CharacterCard({ character }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const fav = isFavorite(character.id)

  return (
    <article className="card">
      <button
        className={`fav-btn ${fav ? 'active' : ''}`}
        onClick={(e) => {
          e.preventDefault() // Previene comportamientos inesperados si está cerca de un enlace
          toggleFavorite(character)
        }}
        title={fav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        aria-label={`Marcar a ${character.name} como favorito`}
        aria-pressed={fav}
      >
        {fav ? '★' : '☆'}
      </button>

      <Link to={`/personaje/${character.id}`} className="card-link">
        <img 
          src={character.image} 
          alt={`Retrato de ${character.name}`} 
          loading="lazy" 
          width="300" // Ayuda a prevenir el "Layout Shift" mientras carga
          height="300"
        />
        <div className="card-body">
          <h3>{character.name}</h3>
          <p className="status">
            <span 
              className="dot" 
              style={{ background: statusColor[character.status] }} 
              aria-hidden="true" // Oculta el punto decorativo a los lectores de pantalla
            />
            {character.status} - {character.species}
          </p>
        </div>
      </Link>
    </article>
  )
}

// Exportamos el componente memorizado
export default memo(CharacterCard)