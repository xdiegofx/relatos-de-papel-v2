import "./searchBar.css";

// Barra de búsqueda del catálogo. No guarda estado propio:
// recibe los valores y avisa a la página cuando cambian (componente controlado).
function SearchBar({ searchTerm, onSearchChange, category, onCategoryChange, categories, onClear }) {
  const hasFilters = searchTerm !== "" || category !== "";

  return (
    <form className="search-bar" role="search" onSubmit={(e) => e.preventDefault()}>
      <input
        className="form-control search-bar__input"
        type="search"
        placeholder="Buscar por título..."
        aria-label="Buscar por título"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        className="form-select search-bar__select"
        aria-label="Filtrar por categoría"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="">Todas las categorías</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <button
        type="button"
        className="btn btn-outline-secondary search-bar__clear"
        onClick={onClear}
        disabled={!hasFilters}
      >
        Limpiar
      </button>
    </form>
  );
}

export default SearchBar;
