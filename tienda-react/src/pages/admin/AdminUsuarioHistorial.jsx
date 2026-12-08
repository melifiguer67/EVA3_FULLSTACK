import { Link, useParams } from 'react-router-dom';
import { ordenService, usuarioService } from '../../services/storageService';

export default function AdminUsuarioHistorial() {
  const { id } = useParams();
  const usuario = usuarioService.getById(id);
  const ordenes = ordenService.getByUsuario(id);

  if (!usuario) {
    return (
      <div className="card p-4">
        <p className="mb-2">Usuario no encontrado.</p>
        <Link to="/admin/usuarios" className="btn btn-primary btn-sm">
          Volver
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-primary-brand mb-0">
            Historial de Compras: {usuario.nombre} {usuario.apellidos}
          </h2>
          <small className="text-muted">RUN: {usuario.run} | {usuario.correo}</small>
        </div>
        <Link to="/admin/usuarios" className="btn btn-outline-primary btn-sm">
          Volver a Usuarios
        </Link>
      </div>

      <div className="card p-3 shadow-sm">
        {ordenes.length === 0 ? (
          <p className="text-muted text-center my-4">
            Este usuario aún no registra órdenes de compra.
          </p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Código Boleta</th>
                  <th>Fecha</th>
                  <th>Productos</th>
                  <th>Total</th>
                  <th>Detalle</th>
                </tr>
              </thead>
              <tbody>
                {ordenes.map((o) => (
                  <tr key={o.id}>
                    <td className="fw-bold">{o.codigo}</td>
                    <td>{o.fecha}</td>
                    <td>{o.items.length} ítem(s)</td>
                    <td className="fw-bold text-accent">
                      ${Number(o.total).toLocaleString('es-CL')}
                    </td>
                    <td>
                      <Link
                        to={`/admin/ordenes/${o.id}`}
                        className="btn btn-outline-primary btn-sm"
                      >
                        Mostrar Boleta
                      </Link>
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