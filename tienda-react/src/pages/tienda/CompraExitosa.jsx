import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ordenService } from '../../services/storageService';

export default function CompraExitosa() {
  const { ordenId } = useParams();
  const [emailEnviado, setEmailEnviado] = useState(false);

  const orden = ordenService.getById(ordenId);

  if (!orden) {
    return (
      <div className="container my-5">
        <div className="card p-5 text-center">
          <h4 className="text-primary-brand mb-3">Orden no encontrada</h4>
          <div>
            <Link to="/" className="btn btn-primary">
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-4" style={{ maxWidth: '880px' }}>
      <div className="card p-4 shadow-sm">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-check-circle-fill text-accent fs-3"></i>
            <div>
              <h4 className="fw-bold mb-0">
                Se ha realizado la compra. nro #{orden.id}
              </h4>
              <small className="text-muted">Fecha: {orden.fecha}</small>
            </div>
          </div>
          <span className="badge badge-secondary-custom fs-6">
            Código order: {orden.codigo}
          </span>
        </div>

        <hr />

        {}
        <div className="row g-3 mb-3">
          <div className="col-md-4">
            <label className="form-label small text-muted">Nombre</label>
            <input
              type="text"
              className="form-control bg-light"
              value={orden.cliente.nombre}
              readOnly
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small text-muted">Apellidos</label>
            <input
              type="text"
              className="form-control bg-light"
              value={orden.cliente.apellidos}
              readOnly
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small text-muted">Correo</label>
            <input
              type="text"
              className="form-control bg-light"
              value={orden.cliente.correo}
              readOnly
            />
          </div>
        </div>

        {/* Dirección */}
        <h6 className="fw-bold text-primary-brand mt-2 mb-3">
          Dirección de entrega de los productos
        </h6>
        <div className="row g-3 mb-4">
          <div className="col-md-8">
            <label className="form-label small text-muted">Calle</label>
            <input
              type="text"
              className="form-control bg-light"
              value={orden.cliente.calle}
              readOnly
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small text-muted">Departamento</label>
            <input
              type="text"
              className="form-control bg-light"
              value={orden.cliente.departamento || 'N/A'}
              readOnly
            />
          </div>
          <div className="col-md-6">
            <label className="form-label small text-muted">Región</label>
            <input
              type="text"
              className="form-control bg-light"
              value={orden.cliente.region}
              readOnly
            />
          </div>
          <div className="col-md-6">
            <label className="form-label small text-muted">Comuna</label>
            <input
              type="text"
              className="form-control bg-light"
              value={orden.cliente.comuna}
              readOnly
            />
          </div>
          {orden.cliente.indicaciones && (
            <div className="col-12">
              <label className="form-label small text-muted">Indicaciones</label>
              <textarea
                className="form-control bg-light"
                rows="2"
                value={orden.cliente.indicaciones}
                readOnly
              ></textarea>
            </div>
          )}
        </div>

        {/* Detalle de productos */}
        <div className="table-responsive mb-3">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {orden.items.map((item, idx) => (
                <tr key={idx}>
                  <td>
                    <img
                      src={item.imagen || '/assets/img/banner.png'}
                      alt={item.nombre}
                      width="40"
                      height="40"
                      className="rounded object-fit-cover"
                    />
                  </td>
                  <td>{item.nombre}</td>
                  <td>${Number(item.precio).toLocaleString('es-CL')}</td>
                  <td>{item.cantidad}</td>
                  <td className="fw-semibold">
                    ${(Number(item.precio) * Number(item.cantidad)).toLocaleString('es-CL')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card p-3 bg-surface text-center mb-3">
          <h4 className="fw-bold text-primary-brand mb-0">
            Total pagado: ${Number(orden.total).toLocaleString('es-CL')}
          </h4>
        </div>

        {emailEnviado && (
          <div className="alert alert-success py-2 text-center">
            Boleta enviada correctamente a <strong>{orden.cliente.correo}</strong>.
          </div>
        )}

        <div className="d-flex flex-wrap justify-content-center gap-2">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => setEmailEnviado(true)}
          >
            <i className="bi bi-envelope me-2"></i>
            Enviar boleta por email
          </button>
          <button
            type="button"
            className="btn btn-accent"
            onClick={() => window.print()}
          >
            <i className="bi bi-printer me-2"></i>
            Imprimir boleta en PDF
          </button>
          <Link to="/productos" className="btn btn-outline-primary">
            Seguir comprando
          </Link>
        </div>
      </div>
    </div>
  );
}