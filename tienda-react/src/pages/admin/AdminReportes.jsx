import {
  categoriaService,
  contactoService,
  ordenService,
  productoService
} from '../../services/storageService';

export default function AdminReportes() {
  const ordenes = ordenService.getAll();
  const productos = productoService.getAll();
  const categorias = categoriaService.getAll();
  const contactos = contactoService.getAll();

  const ingresosTotales = ordenes.reduce((acc, o) => acc + Number(o.total || 0), 0);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-primary-brand mb-0">Reportes Generales</h2>
          <small className="text-muted">Consolidado de ventas, categorías y mensajes recibidos</small>
        </div>
        <button
          type="button"
          className="btn btn-accent btn-sm"
          onClick={() => window.print()}
        >
          <i className="bi bi-printer me-1"></i>
          Imprimir Reporte
        </button>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card p-3 bg-surface">
            <small className="text-muted">Ingresos Acumulados</small>
            <h3 className="fw-bold text-accent mb-0">
              ${ingresosTotales.toLocaleString('es-CL')}
            </h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 bg-surface">
            <small className="text-muted">Ticket Promedio</small>
            <h3 className="fw-bold text-primary-brand mb-0">
              $
              {ordenes.length > 0
                ? Math.round(ingresosTotales / ordenes.length).toLocaleString('es-CL')
                : 0}
            </h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 bg-surface">
            <small className="text-muted">Mensajes de Contacto</small>
            <h3 className="fw-bold text-secondary mb-0">{contactos.length}</h3>
          </div>
        </div>
      </div>

      {/* Distribución por Categoría */}
      <div className="card p-3 mb-4 shadow-sm">
        <h5 className="fw-bold text-primary-brand mb-3">Stock por Categoría</h5>
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Categoría</th>
                <th>Cantidad de Productos</th>
                <th>Unidades en Stock</th>
              </tr>
            </thead>
            <tbody>
              {categorias.map((cat) => {
                const prodsCat = productos.filter(
                  (p) => Number(p.categoriaId) === Number(cat.id)
                );
                const unidades = prodsCat.reduce((acc, p) => acc + Number(p.stock || 0), 0);
                return (
                  <tr key={cat.id}>
                    <td className="fw-semibold">{cat.nombre}</td>
                    <td>{prodsCat.length}</td>
                    <td>{unidades} unidades</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mensajes de contacto recibidos */}
      <div className="card p-3 shadow-sm">
        <h5 className="fw-bold text-primary-brand mb-3">Últimos Mensajes de Contacto</h5>
        {contactos.length === 0 ? (
          <p className="text-muted mb-0">No se han recibido mensajes desde el formulario.</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Mensaje</th>
                </tr>
              </thead>
              <tbody>
                {contactos.map((c) => (
                  <tr key={c.id}>
                    <td>{c.fecha}</td>
                    <td className="fw-semibold">{c.nombre}</td>
                    <td>{c.correo}</td>
                    <td>{c.comentario}</td>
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