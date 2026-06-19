import { useState } from 'react'
import CharacterCard from '../components/CharacterCard.jsx'
import Filters from '../components/Filters.jsx'
import Pagination from '../components/Pagination.jsx'
import { useDebounce } from '../hooks/useDebounce.js'
import { useCharacters } from '../hooks/useCharacters.js' // PLURAL

export default function Home() {
  const [filters, setFilters] = useState({ name: '', status: '', gender: '', page: 1 })
  const debouncedFilters = useDebounce(filters, 500)
  
  // Usamos data y plural
  const { data, loading, error } = useCharacters(debouncedFilters)

  function changePage(page) {
    setFilters((prev) => ({ ...prev, page }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main>
      <h1>Personajes</h1>
      <Filters filters={filters} onChange={setFilters} />

      <div aria-live="polite" className="status-messages">
        {loading && <p className="message">Cargando personajes...</p>}
        {error && <p className="message error" role="alert">{error}</p>}
        {!loading && !error && data?.results?.length === 0 && (
          <p className="message">No se encontraron personajes con esos filtros.</p>
        )}
      </div>

      <div className="grid">
        {data?.results?.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>

      <Pagination
        page={filters.page}
        totalPages={data?.info?.pages}
        onPageChange={changePage}
      />
    </main>
  )
}