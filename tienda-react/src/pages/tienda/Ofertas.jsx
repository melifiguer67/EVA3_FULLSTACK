import { Link } from 'react-router-dom';
import { categoriaService, productoService } from '../../services/storageService';
import ProductCard from '../../components/ProductCard';

export default function Ofertas() {
  const ofertas = productoService.getOfertas();
  const categorias = categoriaService.getAll();

  const obtenerNombreCategoria = (catId) => {
    const cat = categorias.find((c) => c.id === Number(catId));
    return cat ? cat.nombre : '';
  };

  return (
    <div className="container my-4">
      <div className="card p-4 mb-4 bg-surface text-center">
        <span className="badge badge-secondary-custom mx-auto mb-2 px-3 py-2">
          Promociones Activas
        </span>
        <h2 className="fw-bold text-primary-brand mb-2">Ofertas Especiales</h2>
        <p className="mb-0">
          Aprovecha precios rebajados y títulos gratuitos seleccionados para la comunidad.
        </p>
      </div>

      {ofertas.length === 0 ? (
        <div className="card p-5 text-center">
          <h5 className="text-muted mb-3">No hay ofertas disponibles en este momento.</h5>
          <div>
            <Link to="/productos" className="btn btn-primary">
              Ver todo el catálogo
            </Link>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {ofertas.map((prod) => (
            <div key={prod.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <ProductCard
                producto={prod}
                nombreCategoria={obtenerNombreCategoria(prod.categoriaId)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}