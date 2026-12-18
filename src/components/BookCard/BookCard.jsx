import { Link } from "react-router-dom";
import "./bookCard.css";

// Tarjeta de un libro. La portada y el título llevan a la vista de detalle.
function BookCard({ book }) {
  const detailUrl = `/book/${book.id}`;

  return (
    <article className="book-card card h-100 shadow-sm">
      <Link to={detailUrl} className="book-card__media" aria-label={`Ver ${book.titulo}`}>
        <img className="book-card__image" src={book.cover} alt={book.titulo} loading="lazy" />
      </Link>

      <div className="card-body book-card__body">
        <div className="book-card__header">
          <h5 className="book-card__title">
            <Link to={detailUrl} className="book-card__title-link">
              {book.titulo}
            </Link>
          </h5>
          <span className="badge text-bg-light book-card__category">{book.categoria}</span>
        </div>

        <p className="book-card__author">{book.autor}</p>
        <p className="book-card__desc">{book.descripcion}</p>

        <div className="book-card__footer">
          <strong className="book-card__price">
            ${Number(book.precio).toLocaleString("es-CO")}
          </strong>
          <Link className="btn btn-primary btn-sm" to={detailUrl}>
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}

export default BookCard;
