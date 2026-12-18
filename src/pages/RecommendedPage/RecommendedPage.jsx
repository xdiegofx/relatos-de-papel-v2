import { useEffect, useState } from "react";
import BookCard from "../../components/BookCard/BookCard";
import { useBooks } from "../../hooks/useBooks";
import "./recommendedPage.css";

function RecommendedPage() {
  const { getRandomBooks } = useBooks();
  const [recommended, setRecommended] = useState([]);

  useEffect(() => {
    setRecommended(getRandomBooks(4));
  }, [getRandomBooks]);

  return (
    <div className="recommended-page container py-4">
      <header className="recommended-page__header">
        <h2 className="recommended-page__title">Recomendados</h2>
        <p className="recommended-page__subtitle">Una selección al azar de nuestro catálogo.</p>
      </header>

      <hr className="my-4" />

      <div className="row g-3">
        {recommended.map((b) => (
          <div key={b.id} className="col-12 col-sm-6 col-lg-3">
            <BookCard book={b} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecommendedPage;

