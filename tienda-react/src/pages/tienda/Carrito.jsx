import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { productoService } from '../../services/storageService';

export default function Carrito() {
  const navigate = useNavigate();
  const {
    items,
    subtotal,
    cuponAplicado,
    descuentoPorcentaje,
    montoDescuento,
    total,
    agregarAlCarrito,
    actualizarCantidad,
    eliminarDelCarrito,
    limpiarCarrito,
    aplicarCupon
  } = useCart();

  const [codigoCupon, setCodigoCupon] = useState(cuponAplicado || '');
  const [mensajeCupon, setMensajeCupon] = useState(null);
  const [alertaStock, setAlertaStock] = useState('');

  const productosSugeridos = productoService.getAll().slice(0, 4);

  const handleCambiarCantidad = (productoId, nuevaCantidad) => {
    setAlertaStock('');
    const res = actualizarCantidad(productoId, nuevaCantidad);
    if (res && !res.ok) {
      setAlertaStock(res.mensaje);
    }
  };

  const handleAplicarCupon = (e) => {
    e.preventDefault();
    const res = aplicarCupon(codigoCupon);
    setMensajeCupon(res);
  };

  return (
    <div className="container my-4">
      <div className="alert bg-surface border d-flex justify-content-between align-items-center mb-4">
        <div>
          <strong>Carrito de Compras:</strong> La información se sincroniza automáticamente con{' '}
          <code>localStorage</code>.
        </div>
        <Link to="/productos" className="btn btn-outline-primary btn-sm">
          Seguir comprando
        </Link>
      </div>

      {alertaStock && (
        <div className="alert alert-warning py-2" role="alert">
          {alertaStock}
        </div>
      )}

      <div className="row g-4">
        {}
        <div className="col-lg-5">
          <h4 className="fw-bold text-primary-brand mb-3">Añadir rápido</h4>
          <div className="row g-3">
            {productosSugeridos.map((prod) => (
              <div key={prod.id} className="col-6">
                <div className="card h-100 p-2 text-center product-card">
                  <img
                    src={prod.imagen || '/assets/img/banner.png'}
                    alt={prod.nombre}
                    className="rounded object-fit-cover mb-2"
                    style={{ height: '100px', width: '100%' }}
                  />
                  <h6 className="small fw-bold text-truncate mb-1" title={prod.nombre}>
                    {prod.nombre}
                  </h6>
                  <div className="fw-bold text-accent small mb-1">
                    {Number(prod.precio) === 0
                      ? 'FREE'
                      : `$${Number(prod.precio).toLocaleString('es-CL')}`}
                  </div>
                  <small className="text-muted d-block mb-2">Stock: {prod.stock}</small>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm mt-auto"
                    disabled={Number(prod.stock) <= 0}
                    onClick={() => {
                      const res = agregarAlCarrito(prod, 1);
                      if (!res.ok) setAlertaStock(res.mensaje);
                    }}
                  >
                    Añadir
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {}
        <div className="col-lg-7">
          <h4 className="fw-bold text-primary-brand mb-3">Tu Carrito</h4>

          {items.length === 0 ? (
            <div className="card p-5 text-center shadow-sm">
              <i className="bi bi-cart-x fs-1 text-muted mb-2"></i>
              <h5 className="text-muted mb-3">Tu carrito está vacío</h5>
              <div>
                <Link to="/productos" className="btn btn-primary">
                  Explorar productos
                </Link>
              </div>
            </div>
          ) : (
            <div className="card p-3 shadow-sm">
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Imagen</th>
                      <th>Nombre</th>
                      <th>Precio</th>
                      <th className="text-center">Cantidad</th>
                      <th>Subtotal</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr key={item.productoId}>
                        <td>
                          <img
                            src={item.imagen || '/assets/img/banner.png'}
                            alt={item.nombre}
                            width="48"
                            height="48"
                            className="rounded object-fit-cover"
                          />
                        </td>
                        <td className="fw-semibold">{item.nombre}</td>
                        <td>${item.precio.toLocaleString('es-CL')}</td>
                        <td>
                          <div className="d-flex justify-content-center align-items-center gap-1">
                            <button
                              type="button"
                              className="btn btn-outline-secondary btn-sm px-2"
                              onClick={() =>
                                handleCambiarCantidad(item.productoId, item.cantidad - 1)
                              }
                            >
                              -
                            </button>
                            <span className="px-2 fw-bold">{item.cantidad}</span>
                            <button
                              type="button"
                              className="btn btn-outline-secondary btn-sm px-2"
                              onClick={() =>
                                handleCambiarCantidad(item.productoId, item.cantidad + 1)
                              }
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="fw-bold">
                          ${(item.precio * item.cantidad).toLocaleString('es-CL')}
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => eliminarDelCarrito(item.productoId)}
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {}
              <form onSubmit={handleAplicarCupon} className="row g-2 align-items-center my-2">
                <div className="col-sm-7">
                  <label htmlFor="input-cupon" className="visually-hidden">
                    Cupón de descuento
                  </label>
                  <input
                    id="input-cupon"
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Ingrese cupón (Ej: DUOC10)"
                    value={codigoCupon}
                    onChange={(e) => setCodigoCupon(e.target.value)}
                  />
                </div>
                <div className="col-sm-5">
                  <button type="submit" className="btn btn-secondary btn-sm w-100">
                    Aplicar cupón
                  </button>
                </div>
                {mensajeCupon && (
                  <div className="col-12">
                    <small
                      className={`fw-semibold ${
                        mensajeCupon.ok ? 'text-accent' : 'text-danger'
                      }`}
                    >
                      {mensajeCupon.mensaje}
                    </small>
                  </div>
                )}
              </form>

              <hr />

              {/* Totales */}
              <div className="text-end mb-3">
                <div className="text-muted">
                  Subtotal: <strong>${subtotal.toLocaleString('es-CL')}</strong>
                </div>
                {descuentoPorcentaje > 0 && (
                  <div className="text-accent">
                    Descuento ({descuentoPorcentaje}%):{' '}
                    <strong>-${montoDescuento.toLocaleString('es-CL')}</strong>
                  </div>
                )}
                <div className="fs-4 fw-bold text-primary-brand mt-1">
                  Total: ${total.toLocaleString('es-CL')}
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={limpiarCarrito}
                >
                  Limpiar
                </button>
                <button
                  type="button"
                  className="btn btn-accent fw-semibold"
                  onClick={() => navigate('/checkout')}
                >
                  Comprar ahora
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}