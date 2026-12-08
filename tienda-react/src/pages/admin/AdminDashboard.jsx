import { Link } from 'react-router-dom';
import {
  ordenService,
  productoService,
  usuarioService
} from '../../services/storageService';

export default function AdminDashboard() {
  const ordenes = ordenService.getAll();
  const productos = productoService.getAll();
  const criticos = productoService.getCriticos();
  const usuarios = usuarioService.getAll();

  const inventarioTotal = productos.reduce((acc, p) => acc + Number(p.stock || 0), 0);

  const accesos = [
    {
      titulo: 'Dashboard',
      desc: 'Visión general de todas las métricas y estadísticas clave del sistema.',
      ruta: '/admin',
      icono: 'bi-speedometer2'
    },
    {
      titulo: 'Órdenes',
      desc: 'Gestión y seguimiento de todas las órdenes de compra realizadas.',
      ruta: '/admin/ordenes',
      icono: 'bi-cart-check'
    },
    {
      titulo: 'Productos',
      desc: 'Administrar inventario, precios, ofertas y detalles de productos.',
      ruta: '/admin/productos',
      icono: 'bi-box-seam'
    },
    {
      titulo: 'Categorías',
      desc: 'Organizar productos en categorías para facilitar su navegación.',
      ruta: '/admin/categorias',
      icono: 'bi-tags'
    },
    {
      titulo: 'Usuarios',
      desc: 'Gestión de cuentas de usuario, historial y roles dentro del sistema.',
      ruta: '/admin/usuarios',
      icono: 'bi-people'
    },
    {
      titulo: 'Reportes',
      desc: 'Generación de informes detallados sobre las operaciones del sistema.',
      ruta: '/admin/reportes',
      icono: 'bi-bar-chart-line'
    },
    {
      titulo: 'Perfil',
      desc: 'Administración de la información personal y configuración de cuenta.',
      ruta: '/admin/perfil',
      icono: 'bi-person-circle'
    },
    {
      titulo: 'Tienda',
      desc: 'Visualiza tu tienda pública en tiempo real y prueba el flujo de compra.',
      ruta: '/',
      icono: 'bi-shop'
    }
  ];

  return (
    <div>
      <div className="mb-4">
        <h2 className="fw-bold text-primary-brand mb-1">Dashboard</h2>
        <p className="text-muted mb-0">Resumen de las actividades y estado del inventario</p>
      </div>

      {/* Tarjetas KPI superiores (Figura 9) */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card text-white bg-primary p-3 shadow-sm h-100">
            <div className="d-flex align-items-center gap-3">
              <i className="bi bi-cart3 fs-1"></i>
              <div>
                <div className="small opacity-75">Compras / Órdenes</div>
                <div className="fs-2 fw-bold">{ordenes.length}</div>
              </div>
            </div>
            <small className="mt-2 d-block opacity-75">
              Órdenes registradas en sistema
            </small>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-white p-3 shadow-sm h-100" style={{ backgroundColor: 'var(--color-accent)' }}>
            <div className="d-flex align-items-center gap-3">
              <i className="bi bi-box-seam fs-1"></i>
              <div>
                <div className="small opacity-75">Productos</div>
                <div className="fs-2 fw-bold">{productos.length}</div>
              </div>
            </div>
            <small className="mt-2 d-block opacity-75">
              Inventario actual: {inventarioTotal} unidades ({criticos.length} críticos)
            </small>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-white p-3 shadow-sm h-100" style={{ backgroundColor: 'var(--color-secondary)' }}>
            <div className="d-flex align-items-center gap-3">
              <i className="bi bi-people fs-1"></i>
              <div>
                <div className="small opacity-75">Usuarios</div>
                <div className="fs-2 fw-bold">{usuarios.length}</div>
              </div>
            </div>
            <small className="mt-2 d-block opacity-75">
              Clientes, Vendedores y Administradores
            </small>
          </div>
        </div>
      </div>

      {/* Cuadrícula de Accesos Directos */}
      <div className="row g-3">
        {accesos.map((item, idx) => (
          <div key={idx} className="col-sm-6 col-lg-3">
            <Link to={item.ruta} className="text-decoration-none">
              <div className="card h-100 p-3 text-center product-card">
                <i className={`bi ${item.icono} fs-2 text-primary-brand mb-2`}></i>
                <h6 className="fw-bold text-primary-brand">{item.titulo}</h6>
                <p className="small text-muted mb-0">{item.desc}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}