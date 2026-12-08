import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { categoriaService, productoService } from '../../services/storageService';
import { useCart } from '../../context/CartContext';
import ProductCard from '../../components/ProductCard';

export default function DetalleProducto() {
  const { id } = useParams();
  const { agregarAlCarrito } = useCart();
  const [cantidad, setCantidad] = useState(1);
  const [mensaje, setMensaje] = useState(null);

  const producto = productoService.getById(id);

  if (!producto) {
    return (
      <div className="container my-5">
        <div className="card p-5 text-center">
          <h3 className="text-primary-brand mb-3">Producto no encontrado</h3>
          <p className="text-muted">El producto que buscas no existe o fue eliminado.</p>
          <div>
            <Link to="/productos" className="btn btn-primary">
              Volver al catálogo
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const categoria = categoriaService.getById(producto.categoriaId);
  const relacionados = productoService
    .getByCategoria(producto.categoriaId)
    .filter((p) => p.id !== producto.id)
    .slice(0, 4);

  const stockDisponible = Number(producto.stock);
  const sinStock = stockDisponible <= 0;

  const handleAgregar = () => {
    const res = agregarAlCarrito(producto, Number(cantidad));
    setMensaje(res);
  };

  return (
    <div className="container my-4">
      {}
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          {categoria && (
            <li className="breadcrumb-item">
              <Link to={`/categorias/${categoria.id}`}>{categoria.nombre}</Link>
            </li>
          )}
          <li className="breadcrumb-item active" aria-current="page">
            {producto.nombre}
          </li>
        </ol>
      </nav>

      {}
      <div className="card p-4 shadow-sm mb-5">
        <div className="row g-4 align-items-center">
          <div className="col-md-6 text-center">
            <img
              src={producto.imagen || '/assets/img/banner.png'}
              alt={producto.nombre}
              className="img-fluid rounded border object-fit-cover"
              style={{ maxHeight: '380px', width: '100%' }}
            />
          </div>

          <div className="col-md-6">
            <div className="d-flex justify-content-between align-items-start mb-2">
              <span className="badge badge-secondary-custom">
                Código: {producto.codigo}
              </span>
              {producto.enOferta && <span className="badge bg-success">En Oferta</span>}
            </div>

            <h1 className="h2 fw-bold text-primary-brand mb-3">{producto.nombre}</h1>

            <div className="mb-3">
              {producto.enOferta && producto.precioAnterior && (
                <span className="text-muted text-decoration-line-through me-2 fs-5">
                  ${Number(producto.precioAnterior).toLocaleString('es-CL')}
                </span>
              )}
              <span className="fs-2 fw-bold text-accent">
                {Number(producto.precio) === 0
                  ? 'FREE'
                  : `$${Number(producto.precio).toLocaleString('es-CL')}`}
              </span>
            </div>

            <p className="mb-4">{producto.descripcion || 'Sin descripción adicional.'}</p>

            <p className={`fw-semibold ${sinStock ? 'text-danger' : 'text-muted'}`}>
              {sinStock
                ? 'Actualmente agotado'
                : `Stock disponible: ${stockDisponible} unidades`}
            </p>

            {!sinStock && (
              <div className="row g-2 align-items-center mb-3" style={{ maxWidth: '340px' }}>
                <div className="col-4">
                  <label htmlFor="detalle-cantidad" className="form-label fw-semibold mb-0">
                    Cantidad
                  </label>
                </div>
                <div className="col-8">
                  <input
                    id="detalle-cantidad"
                    type="number"
                    className="form-control"
                    min="1"
                    max={stockDisponible}
                    value={cantidad}
                    onChange={(e) => {
                      const val = Math.max(1, Math.min(stockDisponible, Number(e.target.value)));
                      setCantidad(val);
                    }}
                  />
                </div>
              </div>
            )}

            <button
              type="button"
              className="btn btn-primary btn-lg w-100 mb-3"
              disabled={sinStock}
              onClick={handleAgregar}
            >
              <i className="bi bi-cart-plus me-2"></i>
              Añadir al carrito
            </button>

            {mensaje && (
              <div
                className={`alert ${mensaje.ok ? 'alert-success' : 'alert-danger'} py-2 mb-0`}
                role="alert"
              >
                {mensaje.mensaje}{' '}
                {mensaje.ok && (
                  <Link to="/carrito" className="fw-bold text-decoration-underline ms-1">
                    Ir al carrito
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {}
      {relacionados.length > 0 && (
        <section>
          <h4 className="fw-bold text-primary-brand mb-3">Productos Relacionados</h4>
          <div className="row g-4">
            {relacionados.map((rel) => (
              <div key={rel.id} className="col-12 col-sm-6 col-md-3">
                <ProductCard
                  producto={rel}
                  nombreCategoria={categoria ? categoria.nombre : ''}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}