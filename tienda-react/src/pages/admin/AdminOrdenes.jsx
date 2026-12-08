import { Link } from 'react-router-dom';
import { ordenService } from '../../services/storageService';

export default function AdminOrdenes() {
  const ordenes = ordenService.getAll();

  return (
    <div>
      <div className="mb-4">
        <h2 className="fw-bold text-primary-brand mb-0">Órdenes / Boletas</h2>
        <small className="text-muted">Listado de compras realizadas en la tienda</small>
      </div>

      <div className="card p-3 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Código</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Correo</th>
                <th>Estado</th>
                <th>Total</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {ordenes.map((ord) => (
                <tr key={ord.id}>
                  <td className="fw-bold">{ord.codigo}</td>
                  <td>{ord.fecha}</td>
                  <td>
                    {ord.cliente.nombre} {ord.cliente.apellidos}
                  </td>
                  <td>{ord.cliente.correo}</td>
                  <td>
                    <span className="badge bg-success">{ord.estado}</span>
                  </td>
                  <td className="fw-bold">${Number(ord.total).toLocaleString('es-CL')}</td>
                  <td>
                    <Link
                      to={`/admin/ordenes/${ord.id}`}
                      className="btn btn-primary btn-sm"
                    >
                      Mostrar Boleta
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}