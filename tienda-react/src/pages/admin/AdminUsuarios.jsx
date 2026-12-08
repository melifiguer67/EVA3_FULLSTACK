import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usuarioService } from '../../services/storageService';
import { useAuth } from '../../context/AuthContext';

export default function AdminUsuarios() {
  const { usuario: sesionActual } = useAuth();
  const [usuarios, setUsuarios] = useState(() => usuarioService.getAll());

  const handleEliminar = (id, nombre) => {
    if (sesionActual && sesionActual.id === id) {
      alert('No puedes eliminar tu propio usuario administrador en sesión.');
      return;
    }
    if (!window.confirm(`¿Eliminar al usuario "${nombre}"?`)) return;
    usuarioService.remove(id);
    setUsuarios(usuarioService.getAll());
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-primary-brand mb-0">Mantenedor de Usuarios</h2>
          <small className="text-muted">Control de perfiles, roles y compras de clientes</small>
        </div>
        <Link to="/admin/usuarios/nuevo" className="btn btn-primary btn-sm fw-semibold">
          <i className="bi bi-person-plus me-1"></i>
          Nuevo Usuario
        </Link>
      </div>

      <div className="card p-3 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>RUN</th>
                <th>Nombre Completo</th>
                <th>Correo</th>
                <th>Tipo Usuario</th>
                <th>Comuna / Región</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td className="fw-semibold">{u.run}</td>
                  <td>
                    {u.nombre} {u.apellidos}
                  </td>
                  <td>{u.correo}</td>
                  <td>
                    <span
                      className={`badge ${
                        u.tipoUsuario === 'Administrador'
                          ? 'bg-primary'
                          : u.tipoUsuario === 'Vendedor'
                          ? 'badge-secondary-custom'
                          : 'bg-success'
                      }`}
                    >
                      {u.tipoUsuario}
                    </span>
                  </td>
                  <td className="small">
                    {u.comuna}, {u.region}
                  </td>
                  <td>
                    <div className="d-flex gap-1">
                      <Link
                        to={`/admin/usuarios/${u.id}/historial`}
                        className="btn btn-outline-primary btn-sm"
                        title="Historial de compras"
                      >
                        <i className="bi bi-clock-history"></i>
                      </Link>
                      <Link
                        to={`/admin/usuarios/editar/${u.id}`}
                        className="btn btn-secondary btn-sm"
                        title="Editar"
                      >
                        <i className="bi bi-pencil"></i>
                      </Link>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        title="Eliminar"
                        onClick={() => handleEliminar(u.id, u.nombre)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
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