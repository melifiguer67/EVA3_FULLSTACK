import { Link } from 'react-router-dom';
import { categoriaService, productoService } from '../../services/storageService';
import ProductCard from '../../components/ProductCard';

export default function Home() {
  const categorias = categoriaService.getAll();
  const productos = productoService.getAll();

  const obtenerNombreCategoria = (catId) => {
    const cat = categorias.find((c) => c.id === Number(catId));
    return cat ? cat.nombre : '';
  };

  return (
    <div>
      {/* Carrusel Hero (Template Evaluación 2) */}
      <section className="container my-4">
        <div
          id="heroCarousel"
          className="carousel slide rounded overflow-hidden shadow"
          data-bs-ride="carousel"
        >
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
          </div>

          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="/assets/img/banner.png"
                className="d-block w-100 object-fit-cover"
                alt="Nuevos Lanzamientos"
                style={{ height: '340px' }}
              />
              <div
                className="carousel-caption rounded p-3"
                style={{ backgroundColor: 'rgba(24, 20, 29, 0.72)' }}
              >
                <h2 className="fw-bold">Nuevos Lanzamientos</h2>
                <p>Descubre los últimos juegos y accesorios disponibles en nuestra tienda.</p>
                <Link to="/productos" className="btn btn-accent fw-semibold">
                  Ver Productos
                </Link>
              </div>
            </div>

            <div className="carousel-item">
              <img
                src="/assets/img/banner2.png"
                className="d-block w-100 object-fit-cover"
                alt="Ofertas Especiales"
                style={{ height: '340px' }}
              />
              <div
                className="carousel-caption rounded p-3"
                style={{ backgroundColor: 'rgba(24, 20, 29, 0.72)' }}
              >
                <h2 className="fw-bold">Ofertas Imperdibles</h2>
                <p>Aprovecha descuentos exclusivos y títulos Free-to-Play por tiempo limitado.</p>
                <Link to="/ofertas" className="btn btn-primary fw-semibold">
                  Ir a Ofertas
                </Link>
              </div>
            </div>
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Anterior</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Siguiente</span>
          </button>
        </div>
      </section>

      {/* Sección Categorías */}
      <section className="container my-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="fw-bold text-primary-brand mb-0">Categorías</h3>
          <Link to="/categorias" className="btn btn-outline-primary btn-sm">
            Explorar todas
          </Link>
        </div>

        <div className="row g-3">
          {categorias.map((cat) => (
            <div key={cat.id} className="col-6 col-md-3">
              <Link to={`/categorias/${cat.id}`} className="text-decoration-none">
                <div className="card h-100 product-card text-center">
                  <img
                    src={cat.imagen}
                    alt={cat.nombre}
                    className="card-img-top object-fit-cover"
                    style={{ height: '140px' }}
                  />
                  <div className="card-body">
                    <h6 className="fw-bold text-primary-brand mb-1">{cat.nombre}</h6>
                    <small className="text-muted">{cat.descripcion}</small>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="container my-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="fw-bold text-primary-brand mb-0">Productos Destacados</h3>
          <Link to="/productos" className="btn btn-primary btn-sm">
            Ver catálogo completo
          </Link>
        </div>

        <div className="row g-4">
          {productos.map((prod) => (
            <div key={prod.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <ProductCard
                producto={prod}
                nombreCategoria={obtenerNombreCategoria(prod.categoriaId)}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}