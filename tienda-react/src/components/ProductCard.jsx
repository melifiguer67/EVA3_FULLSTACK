import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ producto, nombreCategoria = '' }) {
  const { agregarAlCarrito } = useCart();
  const [feedback, setFeedback] = useState(null);

  const sinStock = Number(producto.stock) <= 0;
  const esGratis = Number(producto.precio) === 0;

  const handleAgregar = () => {
    const res = agregarAlCarrito(producto, 1);
    setFeedback(res);
    setTimeout(() => setFeedback(null), 2000);
  };

  return (
    <div className="card h-100 product-card shadow-sm">
      <div className="position-relative">
        <Link to={`/productos/${producto.id}`}>
          <img
            src={producto.imagen || '/assets/img/banner.png'}
            className="card-img-top object-fit-cover"
            alt={producto.nombre}
            style={{ height: '190px' }}
          />
        </Link>
        {producto.enOferta && (
          <span className="badge badge-secondary-custom position-absolute top-0 end-0 m-2">
            Oferta
          </span>
        )}
      </div>

      <div className="card-body d-flex flex-column">
        {nombreCategoria && (
          <small className="text-muted mb-1">{nombreCategoria}</small>
        )}
        <h5 className="card-title fs-6 fw-bold">
          <Link
            to={`/productos/${producto.id}`}
            className="text-decoration-none text-primary-brand"
          >
            {producto.nombre}
          </Link>
        </h5>

        <div className="mt-auto">
          {producto.enOferta && producto.precioAnterior && (
            <div className="small text-muted text-decoration-line-through">
              ${Number(producto.precioAnterior).toLocaleString('es-CL')}
            </div>
          )}

          <div className="fs-5 fw-bold text-accent mb-1">
            {esGratis ? 'FREE' : `$${Number(producto.precio).toLocaleString('es-CL')}`}
          </div>

          <small className={`d-block mb-2 ${sinStock ? 'text-danger fw-semibold' : 'text-muted'}`}>
            {sinStock ? 'Sin stock' : `Stock disponible: ${producto.stock}`}
          </small>

          {feedback && (
            <div
              className={`small fw-semibold mb-2 ${
                feedback.ok ? 'text-accent' : 'text-danger'
              }`}
            >
              {feedback.mensaje}
            </div>
          )}

          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-primary btn-sm flex-grow-1"
              disabled={sinStock}
              onClick={handleAgregar}
            >
              <i className="bi bi-cart-plus me-1"></i>
              Añadir
            </button>
            <Link
              to={`/productos/${producto.id}`}
              className="btn btn-outline-primary btn-sm"
              title="Ver detalle"
            >
              Detalle
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}