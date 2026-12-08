import { Link, useLocation } from 'react-router-dom';

export default function CompraError() {
  const location = useLocation();
  const datos = location.state || {};

  return (
    <div className="container my-4" style={{ maxWidth: '880px' }}>
      <div className="card p-4 shadow-sm">
        <div className="d-flex align-items-center gap-2 text-danger mb-2">
          <i className="bi bi-x-circle-fill fs-3"></i>
          <h4 className="fw-bold mb-0">No se pudo realizar el pago</h4>
        </div>
        <p className="text-muted mb-3">
          {datos.motivo || 'Ocurrió un inconveniente al procesar tu transacción.'}
        </p>

        <div className="text-center my-3">
          <Link to="/checkout" className="btn btn-accent btn-lg fw-semibold">
            VOLVER A REALIZAR EL PAGO
          </Link>
        </div>

        {datos.cliente && (
          <>
            <hr />
            <h6 className="fw-bold text-primary-brand mb-3">Resumen del intento de compra</h6>
            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <label className="form-label small text-muted">Nombre</label>
                <input
                  type="text"
                  className="form-control bg-light"
                  value={datos.cliente.nombre || ''}
                  readOnly
                />
              </div>
              <div className="col-md-4">
                <label className="form-label small text-muted">Apellidos</label>
                <input
                  type="text"
                  className="form-control bg-light"
                  value={datos.cliente.apellidos || ''}
                  readOnly
                />
              </div>
              <div className="col-md-4">
                <label className="form-label small text-muted">Correo</label>
                <input
                  type="text"
                  className="form-control bg-light"
                  value={datos.cliente.correo || ''}
                  readOnly
                />
              </div>
            </div>
          </>
        )}

        {Array.isArray(datos.items) && datos.items.length > 0 && (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Cantidad</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {datos.items.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.nombre}</td>
                    <td>${Number(item.precio).toLocaleString('es-CL')}</td>
                    <td>{item.cantidad}</td>
                    <td>
                      ${(Number(item.precio) * Number(item.cantidad)).toLocaleString('es-CL')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}