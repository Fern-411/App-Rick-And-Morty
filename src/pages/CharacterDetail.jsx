import { Link, useParams } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { useCharacter } from '../hooks/useCharacter.js' // SINGULAR

export default function CharacterDetail() {
  const { id } = useParams()
  // Usamos character y singular
  const { character, loading, error } = useCharacter(id)
  const { isFavorite, toggleFavorite } = useFavorites()

  if (loading) return <p className="message" aria-live="polite">Cargando detalles...</p>
  if (error) return <p className="message error" aria-live="assertive">{error}</p>
  if (!character) return null

  const fav = isFavorite(character.id)

  return (
    <main className="detail">
      <Link to="/" className="back" aria-label="Volver a la lista de personajes">
        ← Volver
      </Link>

      <article className="detail-card">
        <img src={character.image} alt={`Retrato detallado de ${character.name}`} />
        <div className="detail-info">
          <header className="detail-title">
            <h1>{character.name}</h1>
            <button
              className={`fav-btn ${fav ? 'active' : ''}`}
              onClick={() => toggleFavorite(character)}
              aria-label={fav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            >
              {fav ? '★' : '☆'}
            </button>
          </header>
          <ul>
            <li><strong>Estado:</strong> {character.status}</li>
            <li><strong>Especie:</strong> {character.species}</li>
            {character.type && <li><strong>Tipo:</strong> {character.type}</li>}
            <li><strong>Género:</strong> {character.gender}</li>
            <li><strong>Origen:</strong> {character.origin?.name}</li>
            <li><strong>Ubicación:</strong> {character.location?.name}</li>
            <li><strong>Apariciones:</strong> {character.episode?.length} episodios</li>
          </ul>
        </div>
      </article>
    </main>
  )
}