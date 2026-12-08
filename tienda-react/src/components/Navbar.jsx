import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { categoriaService } from '../services/storageService';

export default function Navbar() {
  const [busqueda, setBusqueda] = useState('');
  const navigate = useNavigate();
  const { usuario, isAuthenticated, canAccessAdmin, logout } = useAuth();
  const { cantidadTotal, total } = useCart();

  const categorias = categoriaService.getAll();

  const handleBuscar = (e) => {
    e.preventDefault();
    const q = busqueda.trim();
    if (q) {
      navigate(`/productos?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/productos');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar-tienda shadow-sm sticky-top">
      {/* Nivel superior: Marca, Buscador y Sesión */}
      <div className="container py-2 border-bottom">
        <div className="row align-items-center g-2">
          <div className="col-6 col-md-3">
            <Link
              to="/"
              className="d-flex align-items-center text-decoration-none fw-bold fs-4 text-primary-brand"
            >
              <img
                src="/assets/img/face-dino3.png"
                alt="Logo Tienda"
                width="40"
                height="40"
                className="rounded me-2 object-fit-cover"
              />
              <span>LevelUp Store</span>
            </Link>
          </div>

          <div className="col-12 col-md-5 order-3 order-md-2">
            <form className="d-flex" onSubmit={handleBuscar} role="search">
              <label htmlFor="navbar-search" className="visually-hidden">
                Buscar productos
              </label>
              <input
                id="navbar-search"
                type="search"
                className="form-control me-2"
                placeholder="Buscar videojuegos, accesorios..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
              <button type="submit" className="btn btn-outline-primary">
                Buscar
              </button>
            </form>
          </div>

          <div className="col-6 col-md-4 order-2 order-md-3 text-end">
            {!isAuthenticated ? (
              <div className="d-inline-flex gap-2">
                <Link to="/login" className="btn btn-outline-primary btn-sm">
                  Iniciar Sesión
                </Link>
                <Link to="/registro" className="btn btn-primary btn-sm">
                  Crear Cuenta
                </Link>
              </div>
            ) : (
              <div className="dropdown d-inline-block">
                <button
                  className="btn btn-outline-primary btn-sm dropdown-toggle"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="bi bi-person-circle me-1"></i>
                  {usuario.nombre} ({usuario.tipoUsuario})
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                  {canAccessAdmin && (
                    <li>
                      <Link className="dropdown-item fw-semibold" to="/admin">
                        <i className="bi bi-speedometer2 me-2"></i>
                        Panel Administración
                      </Link>
                    </li>
                  )}
                  <li>
                    <button
                      type="button"
                      className="dropdown-item text-danger"
                      onClick={handleLogout}
                    >
                      <i className="bi bi-box-arrow-right me-2"></i>
                      Cerrar Sesión
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Nivel inferior: Menú de navegación y Carrito */}
      <nav className="navbar navbar-expand-lg py-2">
        <div className="container">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menuTienda"
            aria-controls="menuTienda"
            aria-expanded="false"
            aria-label="Alternar navegación"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-center" id="menuTienda">
            <ul className="navbar-nav align-items-lg-center gap-lg-3 mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link fw-semibold" to="/" end>
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link fw-semibold" to="/productos">
                  Productos
                </NavLink>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle fw-semibold"
                  href="#categorias"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Categorías
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item fw-semibold" to="/categorias">
                      Ver todas las categorías
                    </Link>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  {categorias.map((cat) => (
                    <li key={cat.id}>
                      <Link className="dropdown-item" to={`/categorias/${cat.id}`}>
                        {cat.nombre}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link fw-semibold" to="/ofertas">
                  Ofertas
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link fw-semibold" to="/nosotros">
                  Nosotros
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link fw-semibold" to="/blogs">
                  Blog
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link fw-semibold" to="/contacto">
                  Contacto
                </NavLink>
              </li>
              <li className="nav-item ms-lg-3">
                <Link to="/carrito" className="btn btn-accent fw-semibold">
                  <i className="bi bi-cart3 me-2"></i>
                  Carrito ${total.toLocaleString('es-CL')}
                  {cantidadTotal > 0 && (
                    <span className="badge bg-light text-dark ms-2">{cantidadTotal}</span>
                  )}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}