// Interface para las props del componente
interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  sideFilter: string;
  setSideFilter: (filter: string) => void;
}

function SearchBar({ searchTerm, setSearchTerm, sideFilter, setSideFilter }: SearchBarProps) {
  return (
    <div className="search-bar">
      <div className="search-input-group">
        <input
          type="text"
          placeholder="Buscar por nombre o película..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      
      <div className="filter-group">
        <label htmlFor="side-filter">Filtrar por lado:</label>
        <select 
          id="side-filter"
          value={sideFilter}
          onChange={(e) => setSideFilter(e.target.value)}
          className="filter-select"
        >
          <option value="all">Todos los lados</option>
          <option value="light">Lado luminoso</option>
          <option value="dark">Lado oscuro</option>
        </select>
      </div>
    </div>
  )
}

export default SearchBar