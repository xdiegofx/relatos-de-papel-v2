import { useMemo, useState } from "react";
import { books } from "../../datosBooks/books";
import BookCard from "../../components/BookCard/BookCard";
import SearchBar from "../../components/SearchBar/SearchBar";
import { normalizeText } from "../../utils/normalizeText";
import "./homePage.css";

function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const categories = useMemo(() => {
    const unique = new Set();
    for (const b of books) unique.add(b.categoria);
    return Array.from(unique).sort();
  }, []);

  const filteredBooks = useMemo(() => {
    const term = normalizeText(searchTerm);

    return books.filter((b) => {
      const matchesTitle = normalizeText(b.titulo).includes(term);
      const matchesCategory = selectedCategory ? b.categoria === selectedCategory : true;
      return matchesTitle && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
  };

  return (
    <div className="home-page container py-4">
      <div className="home-page__header d-flex flex-column flex-md-row gap-3 align-items-md-end justify-content-between">
        <h2 className="home-page__title mb-0">Catálogo</h2>

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          category={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={categories}
          onClear={handleClearFilters}
        />
      </div>

      <hr className="my-4" />

      <p className="home-page__results">Resultados: {filteredBooks.length}</p>

      <div className="row g-3">
        {filteredBooks.map((b) => (
          <div key={b.id} className="col-12 col-sm-6 col-lg-3">
            <BookCard book={b} />
          </div>
        ))}

        {filteredBooks.length === 0 && (
          <div className="col-12">
            <div className="alert alert-warning mb-0">
              No se encontraron libros
              {searchTerm && <> para «{searchTerm}»</>}
              {selectedCategory && <> en {selectedCategory}</>}.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;
