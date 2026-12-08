import { Link, useParams } from 'react-router-dom';
import { ordenService } from '../../services/storageService';

export default function AdminOrdenDetalle() {
  const { id } = useParams();
  const orden = ordenService.getById(id);

  if (!orden) {
    return (
      <div className="card p-4">
        <p>Boleta no encontrada.</p>
        <Link to="/admin/ordenes" className="btn btn-primary btn-sm">
          Volver
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '820px' }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold text-primary-brand mb-0">
          Detalle Boleta #{orden.id} ({orden.codigo})
        </h2>
        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn btn-accent btn-sm"
            onClick={() => window.print()}
          >
            <i className="bi bi-printer me-1"></i>
            Imprimir
          </button>
          <Link to="/admin/ordenes" className="btn btn-outline-primary btn-sm">
            Volver
          </Link>
        </div>
      </div>

      <div className="card p-4 shadow-sm">
        <div className="row mb-3">
          <div className="col-md-6">
            <h6 className="fw-bold text-primary-brand">Datos del Cliente</h6>
            <p className="mb-1">
              <strong>Nombre:</strong> {orden.cliente.nombre} {orden.cliente.apellidos}
            </p>
            <p className="mb-0">
              <strong>Correo:</strong> {orden.cliente.correo}
            </p>
          </div>
          <div className="col-md-6">
            <h6 className="fw-bold text-primary-brand">Dirección de Despacho</h6>
            <p className="mb-1">
              {orden.cliente.calle}{' '}
              {orden.cliente.departamento ? `(${orden.cliente.departamento})` : ''}
            </p>
            <p className="mb-0">
              {orden.cliente.comuna}, {orden.cliente.region}
            </p>
          </div>
        </div>

        <hr />

        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio Unitario</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {orden.items.map((item, idx) => (
                <tr key={idx}>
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

        <div className="text-end fs-4 fw-bold text-primary-brand mt-2">
          Total Boleta: ${Number(orden.total).toLocaleString('es-CL')}
        </div>
      </div>
    </div>
  );
}