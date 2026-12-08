import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categoriaService, productoService } from '../../services/storageService';

export default function AdminCategorias() {
  const [categorias, setCategorias] = useState(() => categoriaService.getAll());
  const productos = productoService.getAll();

  const contarProductos = (catId) =>
    productos.filter((p) => Number(p.categoriaId) === Number(catId)).length;

  const handleEliminar = (id, nombre) => {
    const asociados = contarProductos(id);
    if (asociados > 0) {
      alert(
        `No puedes eliminar "${nombre}" porque tiene ${asociados} producto(s) asociado(s).`
      );
      return;
    }
    if (!window.confirm(`¿Eliminar la categoría "${nombre}"?`)) return;
    categoriaService.remove(id);
    setCategorias(categoriaService.getAll());
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-primary-brand mb-0">Mantenedor de Categorías</h2>
          <small className="text-muted">Organización del catálogo de la tienda</small>
        </div>
        <Link to="/admin/categorias/nueva" className="btn btn-primary btn-sm fw-semibold">
          <i className="bi bi-plus-lg me-1"></i>
          Nueva Categoría
        </Link>
      </div>

      <div className="card p-3 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Productos</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {categorias.map((cat) => (
                <tr key={cat.id}>
                  <td className="fw-semibold">{cat.id}</td>
                  <td>
                    <img
                      src={cat.imagen}
                      alt={cat.nombre}
                      width="48"
                      height="48"
                      className="rounded object-fit-cover"
                    />
                  </td>
                  <td className="fw-bold">{cat.nombre}</td>
                  <td>{cat.descripcion}</td>
                  <td>
                    <span className="badge bg-primary">{contarProductos(cat.id)}</span>
                  </td>
                  <td>
                    <div className="d-flex gap-1">
                      <Link
                        to={`/admin/categorias/editar/${cat.id}`}
                        className="btn btn-secondary btn-sm"
                        title="Editar"
                      >
                        <i className="bi bi-pencil"></i>
                      </Link>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        title="Eliminar"
                        onClick={() => handleEliminar(cat.id, cat.nombre)}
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