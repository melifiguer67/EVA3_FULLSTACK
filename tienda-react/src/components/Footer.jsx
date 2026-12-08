import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categoriaService } from '../services/storageService';

export default function Footer() {
  const [emailNewsletter, setEmailNewsletter] = useState('');
  const [suscrito, setSuscrito] = useState(false);
  const categorias = categoriaService.getAll();

  const handleSuscribir = (e) => {
    e.preventDefault();
    if (emailNewsletter.trim()) {
      setSuscrito(true);
      setEmailNewsletter('');
    }
  };

  return (
    <footer className="footer-tienda mt-auto py-4 border-top">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-md-4">
            <h5 className="fw-bold text-primary-brand mb-2">LevelUp Store</h5>
            <p className="small mb-2">
              Tu tienda especializada en videojuegos, accesorios y cultura geek.
            </p>
            <div className="d-flex gap-2 fs-5 text-secondary">
              <i className="bi bi-credit-card-2-front" title="Visa / Mastercard"></i>
              <i className="bi bi-shield-check" title="Compra Segura"></i>
              <i className="bi bi-controller" title="Gaming Oficial"></i>
            </div>
          </div>

          <div className="col-md-4">
            <h6 className="fw-bold mb-2">Categorías</h6>
            <ul className="list-unstyled d-flex flex-wrap gap-2 mb-0">
              {categorias.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categorias/${cat.id}`}
                    className="text-decoration-none small fw-semibold"
                  >
                    {cat.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-4">
            <h6 className="fw-bold mb-2">¡Mantente en contacto! Únete al Newsletter</h6>
            <form onSubmit={handleSuscribir} className="d-flex gap-2">
              <label htmlFor="newsletter-email" className="visually-hidden">
                Correo electrónico
              </label>
              <input
                id="newsletter-email"
                type="email"
                className="form-control form-control-sm"
                placeholder="Ingresa tu correo"
                value={emailNewsletter}
                onChange={(e) => {
                  setEmailNewsletter(e.target.value);
                  setSuscrito(false);
                }}
                required
              />
              <button type="submit" className="btn btn-secondary btn-sm">
                Suscribir
              </button>
            </form>
            {suscrito && (
              <small className="text-accent d-block mt-1 fw-semibold">
                ¡Gracias por suscribirte a nuestras novedades!
              </small>
            )}
          </div>
        </div>

        <hr className="my-3" />
        <div className="text-center small">
          &copy; {new Date().getFullYear()} LevelUp Store - Evaluación 2 Desarrollo Fullstack II (Duoc UC)
        </div>
      </div>
    </footer>
  );
}