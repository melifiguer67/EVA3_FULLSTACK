import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categoriaService, productoService } from '../../services/storageService';
import { useAuth } from '../../context/AuthContext';

export default function AdminProductos({ modo = 'todos' }) {
  const { isAdmin } = useAuth();
  const [productos, setProductos] = useState(() => productoService.getAll());
  const [busqueda, setBusqueda] = useState('');
  const categorias = categoriaService.getAll();

  const obtenerCategoriaNombre = (catId) => {
    const cat = categorias.find((c) => c.id === Number(catId));
    return cat ? cat.nombre : 'Sin categoría';
  };

  const handleEliminar = (id, nombre) => {
    if (!window.confirm(`¿Seguro que deseas eliminar el producto "${nombre}"?`)) return;
    productoService.remove(id);
    setProductos(productoService.getAll());
  };

  const listaBase =
    modo === 'criticos'
      ? productos.filter((p) => Number(p.stock) <= Number(p.stockCritico ?? 0))
      : productos;

  const filtrados = listaBase.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.codigo.toLowerCase().includes(busqueda.toLowerCase())
  );

  const valorInventario = filtrados.reduce(
    (acc, p) => acc + Number(p.precio) * Number(p.stock),
    0
  );

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h2 className="fw-bold text-primary-brand mb-0">
            {modo === 'criticos'
              ? 'Listado de Productos con Stock Crítico'
              : modo === 'reporte'
              ? 'Reporte de Inventario de Productos'
              : 'Mantenedor de Productos'}
          </h2>
          <small className="text-muted">
            {modo === 'criticos'
              ? 'Productos cuyo stock actual es igual o inferior al umbral crítico.'
              : 'Gestión completa de catálogo e inventario.'}
          </small>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <Link to="/admin/productos" className="btn btn-outline-primary btn-sm">
            Todos
          </Link>
          <Link to="/admin/productos/criticos" className="btn btn-outline-danger btn-sm">
            Stock Crítico
          </Link>
          <Link to="/admin/productos/reporte" className="btn btn-outline-secondary btn-sm">
            Reporte
          </Link>
          {isAdmin && (
            <Link to="/admin/productos/nuevo" className="btn btn-primary btn-sm fw-semibold">
              <i className="bi bi-plus-lg me-1"></i>
              Nuevo Producto
            </Link>
          )}
        </div>
      </div>

      {/* Buscador */}
      <div className="card p-3 mb-3">
        <div className="row g-2 align-items-center">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Filtrar por código o nombre..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          {modo === 'reporte' && (
            <div className="col-md-6 text-md-end">
              <span className="badge bg-primary fs-6">
                Valorización total inventario: ${valorInventario.toLocaleString('es-CL')}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Tabla */}
      <div className="card p-3 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Código</th>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Crítico</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((prod) => {
                const esCritico = Number(prod.stock) <= Number(prod.stockCritico ?? 0);
                return (
                  <tr key={prod.id} className={esCritico ? 'table-warning' : ''}>
                    <td className="fw-semibold">{prod.codigo}</td>
                    <td>
                      <img
                        src={prod.imagen || '/assets/img/banner.png'}
                        alt={prod.nombre}
                        width="42"
                        height="42"
                        className="rounded object-fit-cover"
                      />
                    </td>
                    <td>{prod.nombre}</td>
                    <td>{obtenerCategoriaNombre(prod.categoriaId)}</td>
                    <td>${Number(prod.precio).toLocaleString('es-CL')}</td>
                    <td className="fw-bold">{prod.stock}</td>
                    <td>{prod.stockCritico ?? 0}</td>
                    <td>
                      {esCritico ? (
                        <span className="badge bg-danger">Stock Crítico</span>
                      ) : (
                        <span className="badge bg-success">Normal</span>
                      )}
                    </td>
                    <td>
                      <div className="d-flex gap-1">
                        <Link
                          to={`/productos/${prod.id}`}
                          className="btn btn-outline-secondary btn-sm"
                          title="Ver en tienda"
                        >
                          <i className="bi bi-eye"></i>
                        </Link>
                        {isAdmin && (
                          <>
                            <Link
                              to={`/admin/productos/editar/${prod.id}`}
                              className="btn btn-secondary btn-sm"
                              title="Editar"
                            >
                              <i className="bi bi-pencil"></i>
                            </Link>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              title="Eliminar"
                              onClick={() => handleEliminar(prod.id, prod.nombre)}
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtrados.length === 0 && (
                <tr>
                  <td colSpan="9" className="text-center text-muted py-4">
                    No hay productos para mostrar en esta vista.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}