import { Link, useParams } from "react-router-dom";
import { useBooks } from "../../hooks/useBooks";
import useCart from "../../hooks/useCart";
import "./bookDetailPage.css";

function BookDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const { getBookById } = useBooks();
  const book = getBookById(id);

  if (!book) {
    return (
      <div className="book-detail-page container-fluid py-4">
        <div className="alert alert-danger mb-3">
          No se encontró el libro con id: <strong>{id}</strong>
        </div>
        <Link to="/home" className="btn btn-primary">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => addToCart(book);

  return (
    <div className="book-detail-page container-fluid py-4">
      <div className="book-detail-page__top d-flex align-items-center justify-content-between gap-2 mb-3">
        <h2 className="book-detail-page__title mb-0">Detalle del libro</h2>

        <Link to="/home" className="btn btn-outline-secondary btn-sm">
          Volver
        </Link>
      </div>

      <div className="row g-3 align-items-stretch">
        
        <div className="col-12 col-lg-4">
          <div className="book-detail-page__image-panel">
            <img
              className="book-detail-page__image"
              src={book.cover}
              alt={book.titulo}
            />
          </div>
        </div>

      
        <div className="col-12 col-lg-8">
          <div className="card shadow-sm book-detail-page__panel h-100">
            <div className="card-body book-detail-page__body">
              <div className="d-flex flex-wrap gap-2 align-items-center mb-2">
                <span className="badge text-bg-light">{book.categoria}</span>
                <span className="badge text-bg-secondary">{book.codigo}</span>
              </div>

              <h3 className="book-detail-page__book-title mb-1">{book.titulo}</h3>
              <p className="text-muted mb-3">{book.autor}</p>

              <p className="book-detail-page__description">{book.descripcion}</p>

              <div className="book-detail-page__bottom">
                <div className="d-flex flex-column flex-sm-row gap-2 align-items-sm-center justify-content-between">
                  <div className="book-detail-page__price">
                    ${Number(book.precio).toLocaleString("es-CO")}
                  </div>

                  <button className="btn btn-primary" onClick={handleAddToCart}>
                    Añadir al carrito
                  </button>
                </div>

                <hr className="my-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetailPage;
