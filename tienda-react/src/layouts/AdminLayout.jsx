import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout() {
  const navigate = useNavigate();
  const { usuario, isAdmin, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      {/* Barra superior del panel */}
      <header className="admin-header navbar sticky-top px-3 shadow-sm">
        <div className="d-flex align-items-center gap-2">
          <button
            className="btn btn-outline-light btn-sm d-md-none"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#sidebarAdmin"
            aria-controls="sidebarAdmin"
          >
            <i className="bi bi-list"></i>
          </button>
          <Link to="/admin" className="navbar-brand text-white fw-bold mb-0">
            LevelUp Admin
          </Link>
        </div>

        <div className="d-flex align-items-center gap-3 text-white small">
          <span>
            <i className="bi bi-person-badge me-1"></i>
            {usuario?.nombre} ({usuario?.tipoUsuario})
          </span>
        </div>
      </header>

      <div className="container-fluid flex-grow-1">
        <div className="row h-100">
          {/* Sidebar Responsivo */}
          <nav
            id="sidebarAdmin"
            className="col-md-3 col-lg-2 d-md-block admin-sidebar offcanvas-md offcanvas-start p-3"
          >
            <div className="offcanvas-header d-md-none">
              <h5 className="offcanvas-title fw-bold text-primary-brand">Menú Admin</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                data-bs-target="#sidebarAdmin"
                aria-label="Cerrar"
              ></button>
            </div>

            <div className="offcanvas-body d-flex flex-column p-0 h-100">
              <ul className="nav flex-column mb-auto">
                {isAdmin && (
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/admin" end>
                      <i className="bi bi-speedometer2 me-2"></i>
                      Dashboard
                    </NavLink>
                  </li>
                )}

                {/* Órdenes y Productos visibles para Administrador y Vendedor */}
                <li className="nav-item">
                  <NavLink className="nav-link" to="/admin/ordenes">
                    <i className="bi bi-receipt me-2"></i>
                    Órdenes
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/admin/productos">
                    <i className="bi bi-box-seam me-2"></i>
                    Productos
                  </NavLink>
                </li>

                {/* Módulos exclusivos de Administrador */}
                {isAdmin && (
                  <>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/admin/categorias">
                        <i className="bi bi-tags me-2"></i>
                        Categorías
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/admin/usuarios">
                        <i className="bi bi-people me-2"></i>
                        Usuarios
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/admin/reportes">
                        <i className="bi bi-bar-chart-line me-2"></i>
                        Reportes
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/admin/perfil">
                        <i className="bi bi-person-gear me-2"></i>
                        Perfil
                      </NavLink>
                    </li>
                  </>
                )}
              </ul>

              <hr />

              <div className="d-grid gap-2">
                <Link to="/" className="btn btn-dark btn-sm">
                  <i className="bi bi-shop me-2"></i>
                  Tienda
                </Link>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={handleLogout}
                >
                  <i className="bi bi-box-arrow-right me-2"></i>
                  Cerrar Sesión
                </button>
              </div>
            </div>
          </nav>

          {/* Contenido Central */}
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 py-4">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}