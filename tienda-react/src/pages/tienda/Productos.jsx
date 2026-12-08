import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { categoriaService, productoService } from '../../services/storageService';
import ProductCard from '../../components/ProductCard';

export default function Productos() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [termino, setTermino] = useState(searchParams.get('q') || '');
  const [categoriaFiltro, setCategoriaFiltro] = useState('todas');
  const [soloOfertas, setSoloOfertas] = useState(false);
  const [orden, setOrden] = useState('relevancia');

  const productos = productoService.getAll();
  const categorias = categoriaService.getAll();

  useEffect(() => {
    setTermino(searchParams.get('q') || '');
  }, [searchParams]);

  const handleCambioBusqueda = (valor) => {
    setTermino(valor);
    if (valor.trim()) {
      setSearchParams({ q: valor });
    } else {
      setSearchParams({});
    }
  };

  const limpiarFiltros = () => {
    setTermino('');
    setCategoriaFiltro('todas');
    setSoloOfertas(false);
    setOrden('relevancia');
    setSearchParams({});
  };

  const productosFiltrados = productos
    .filter((p) => {
      const matchTexto =
        p.nombre.toLowerCase().includes(termino.toLowerCase()) ||
        (p.descripcion || '').toLowerCase().includes(termino.toLowerCase());
      const matchCat =
        categoriaFiltro === 'todas' || Number(p.categoriaId) === Number(categoriaFiltro);
      const matchOferta = !soloOfertas || Boolean(p.enOferta);
      return matchTexto && matchCat && matchOferta;
    })
    .sort((a, b) => {
      if (orden === 'precio-asc') return Number(a.precio) - Number(b.precio);
      if (orden === 'precio-desc') return Number(b.precio) - Number(a.precio);
      return 0;
    });

  const obtenerNombreCategoria = (catId) => {
    const cat = categorias.find((c) => c.id === Number(catId));
    return cat ? cat.nombre : '';
  };

  return (
    <div className="container my-4">
      <h2 className="fw-bold text-primary-brand text-center mb-4">Catálogo de Productos</h2>

      {}
      <div className="card p-3 mb-4 shadow-sm">
        <div className="row g-3 align-items-end">
          <div className="col-md-4">
            <label htmlFor="filtro-texto" className="form-label fw-semibold small">
              Buscar por nombre o descripción
            </label>
            <input
              id="filtro-texto"
              type="text"
              className="form-control"
              placeholder="Ej: Dino, RPG, Mousepad..."
              value={termino}
              onChange={(e) => handleCambioBusqueda(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <label htmlFor="filtro-categoria" className="form-label fw-semibold small">
              Categoría
            </label>
            <select
              id="filtro-categoria"
              className="form-select"
              value={categoriaFiltro}
              onChange={(e) => setCategoriaFiltro(e.target.value)}
            >
              <option value="todas">Todas las categorías</option>
              {categorias.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <label htmlFor="filtro-orden" className="form-label fw-semibold small">
              Ordenar por
            </label>
            <select
              id="filtro-orden"
              className="form-select"
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
            >
              <option value="relevancia">Destacados</option>
              <option value="precio-asc">Precio: menor a mayor</option>
              <option value="precio-desc">Precio: mayor a menor</option>
            </select>
          </div>

          <div className="col-md-2 d-flex flex-column gap-2">
            <div className="form-check">
              <input
                id="filtro-ofertas"
                type="checkbox"
                className="form-check-input"
                checked={soloOfertas}
                onChange={(e) => setSoloOfertas(e.target.checked)}
              />
              <label htmlFor="filtro-ofertas" className="form-check-label small fw-semibold">
                Solo ofertas
              </label>
            </div>
            <button
              type="button"
              className="btn btn-outline-primary btn-sm"
              onClick={limpiarFiltros}
            >
              Limpiar filtros
            </button>
          </div>
        </div>
      </div>

      {}
      {productosFiltrados.length === 0 ? (
        <div className="card p-5 text-center">
          <h5 className="text-muted mb-3">No se encontraron productos con esos filtros.</h5>
          <div>
            <button type="button" className="btn btn-primary" onClick={limpiarFiltros}>
              Mostrar todos los productos
            </button>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {productosFiltrados.map((prod) => (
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