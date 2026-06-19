import { useFavorites } from '../context/FavoritesContext.jsx'
import CharacterCard from '../components/CharacterCard.jsx'

export default function Favorites() {
  const { favorites } = useFavorites()

  return (
    <main>
      <h1>Mis Favoritos</h1>

      {favorites.length === 0 ? (
        <section className="message empty-state" aria-live="polite">
          <p>Todavía no tienes favoritos.</p>
          <p>Marca personajes con la estrella (☆) en la página principal para verlos aquí.</p>
        </section>
      ) : (
        <div className="grid">
          {favorites.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </main>
  )
}