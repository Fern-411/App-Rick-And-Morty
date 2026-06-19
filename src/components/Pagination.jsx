export default function Pagination({ page, totalPages, onPageChange }) {
  // Si no hay páginas o los datos no han cargado correctamente, no mostramos nada
  if (!totalPages || totalPages <= 1) return null

  // Generamos un array dinámico con todas las páginas disponibles [1, 2, 3, ..., 42]
  const pagesArray = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav className="pagination" aria-label="Paginación de resultados">
      {/* 1. Botón para saltar a la Primera página */}
      <button 
        onClick={() => onPageChange(1)} 
        disabled={page <= 1}
        aria-label="Ir a la primera página"
        title="Primera página"
      >
        « Primera
      </button>

      {/* 2. Botón Anterior (Original) */}
      <button 
        onClick={() => onPageChange(page - 1)} 
        disabled={page <= 1}
        aria-label="Ir a la página anterior"
      >
        ‹ Anterior
      </button>
      
      {/* 3. El nuevo Selector Rápido */}
      <span aria-current="page" className="page-selector">
        Página{' '}
        <select 
          value={page} 
          onChange={(e) => onPageChange(Number(e.target.value))}
          aria-label="Seleccionar número de página"
        >
          {pagesArray.map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>{' '}
        de {totalPages}
      </span>
      
      {/* 4. Botón Siguiente (Original) */}
      <button 
        onClick={() => onPageChange(page + 1)} 
        disabled={page >= totalPages}
        aria-label="Ir a la página siguiente"
      >
        Siguiente ›
      </button>

      {/* 5. Botón para saltar a la Última página */}
      <button 
        onClick={() => onPageChange(totalPages)} 
        disabled={page >= totalPages}
        aria-label="Ir a la última página"
        title="Última página"
      >
        Última »
      </button>
    </nav>
  )
}