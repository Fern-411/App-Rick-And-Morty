export default function Filters({ filters, onChange }) {
  function handle(field, value) {
    onChange({ ...filters, [field]: value, page: 1 })
  }

  return (
    // Agregamos el rol "search" para semántica
    <search className="filters"> 
      <input
        type="text"
        id="search-name"
        placeholder="Buscar por nombre..."
        value={filters.name}
        onChange={(e) => handle('name', e.target.value)}
        aria-label="Buscar personaje por nombre"
      />

      <select 
        value={filters.status} 
        onChange={(e) => handle('status', e.target.value)}
        aria-label="Filtrar por estado de vida"
      >
        <option value="">Estado (todos)</option>
        <option value="alive">Vivo</option>
        <option value="dead">Muerto</option>
        <option value="unknown">Desconocido</option>
      </select>

      <select 
        value={filters.gender} 
        onChange={(e) => handle('gender', e.target.value)}
        aria-label="Filtrar por género"
      >
        <option value="">Género (todos)</option>
        <option value="female">Femenino</option>
        <option value="male">Masculino</option>
        <option value="genderless">Sin género</option>
        <option value="unknown">Desconocido</option>
      </select>
    </search>
  )
}