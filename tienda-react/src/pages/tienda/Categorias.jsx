import { Link, useParams } from 'react-router-dom';
import { categoriaService, productoService } from '../../services/storageService';
import ProductCard from '../../components/ProductCard';

export default function Categorias() {
  const { categoriaId } = useParams();
  const categorias = categoriaService.getAll();

  const categoriaActiva = categoriaId
    ? categorias.find((c) => c.id === Number(categoriaId)) || categorias[0]
    : categorias[0];

  const productosFiltrados = categoriaActiva
    ? productoService.getByCategoria(categoriaActiva.id)
    : [];

  return (
    <div className="container my-4">
      <h2 className="fw-bold text-primary-brand text-center mb-4">Explorar por Categorías</h2>

      {}
      <div className="row justify-content-center g-3 mb-5">
        {categorias.map((cat) => {
          const esSeleccionada = categoriaActiva && cat.id === categoriaActiva.id;
          return (
            <div key={cat.id} className="col-6 col-sm-4 col-md-3">
              <Link to={`/categorias/${cat.id}`} className="text-decoration-none">
                <div
                  className={`card h-100 text-center p-2 product-card ${
                    esSeleccionada ? 'border-primary border-2 shadow' : ''
                  }`}
                >
                  <img
                    src={cat.imagen}
                    alt={cat.nombre}
                    className="rounded mx-auto d-block object-fit-cover mb-2"
                    style={{ width: '110px', height: '110px' }}
                  />
                  <h6
                    className={`fw-bold mb-0 ${
                      esSeleccionada ? 'text-primary-brand' : 'text-dark'
                    }`}
                  >
                    {cat.nombre}
                  </h6>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {}
      {categoriaActiva && (
        <section>
          <div className="mb-3">
            <h3 className="fw-bold text-primary-brand mb-1">{categoriaActiva.nombre}</h3>
            <p className="text-muted">{categoriaActiva.descripcion}</p>
          </div>

          {productosFiltrados.length === 0 ? (
            <div className="card p-4 text-center">
              <p className="mb-0 text-muted">
                Aún no hay productos registrados en esta categoría.
              </p>
            </div>
          ) : (
            <div className="row g-4">
              {productosFiltrados.map((prod) => (
                <div key={prod.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                  <ProductCard
                    producto={prod}
                    nombreCategoria={categoriaActiva.nombre}
                  />
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}