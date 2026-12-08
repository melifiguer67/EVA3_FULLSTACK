import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { categoriaService, productoService } from '../../services/storageService';
import { validarProductoForm } from '../../utils/validators';

export default function AdminProductoForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const esEdicion = Boolean(id);

  const categorias = categoriaService.getAll();

  const [form, setForm] = useState({
    codigo: '',
    nombre: '',
    descripcion: '',
    precio: '',
    precioAnterior: '',
    enOferta: false,
    stock: '',
    stockCritico: 5,
    categoriaId: categorias[0]?.id || '',
    imagen: '/assets/img/banner.png'
  });

  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (esEdicion) {
      const existente = productoService.getById(id);
      if (existente) {
        setForm({
          codigo: existente.codigo || '',
          nombre: existente.nombre || '',
          descripcion: existente.descripcion || '',
          precio: existente.precio ?? '',
          precioAnterior: existente.precioAnterior ?? '',
          enOferta: Boolean(existente.enOferta),
          stock: existente.stock ?? '',
          stockCritico: existente.stockCritico ?? 0,
          categoriaId: existente.categoriaId || (categorias[0]?.id || ''),
          imagen: existente.imagen || '/assets/img/banner.png'
        });
      }
    }
  }, [esEdicion, id]);

  const alertaStockCritico =
    form.stock !== '' &&
    form.stockCritico !== '' &&
    Number(form.stock) <= Number(form.stockCritico);

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validarProductoForm(form);
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;

    const payload = {
      codigo: form.codigo.trim().toUpperCase(),
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim(),
      precio: Number(form.precio),
      precioAnterior: form.enOferta && form.precioAnterior ? Number(form.precioAnterior) : null,
      enOferta: Boolean(form.enOferta),
      stock: Number(form.stock),
      stockCritico: form.stockCritico === '' ? 0 : Number(form.stockCritico),
      categoriaId: Number(form.categoriaId),
      imagen: form.imagen.trim() || '/assets/img/banner.png'
    };

    if (esEdicion) {
      productoService.update(id, payload);
    } else {
      productoService.create(payload);
    }

    navigate('/admin/productos');
  };

  return (
    <div style={{ maxWidth: '760px' }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold text-primary-brand mb-0">
          {esEdicion ? 'Editar Producto' : 'Nuevo Producto'}
        </h2>
        <Link to="/admin/productos" className="btn btn-outline-primary btn-sm">
          Volver al listado
        </Link>
      </div>

      {alertaStockCritico && (
        <div className="alert alert-warning fw-semibold" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          Alerta: El stock ingresado ({form.stock}) es igual o inferior al stock crítico (
          {form.stockCritico}).
        </div>
      )}

      <div className="card p-4 shadow-sm">
        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-4">
              <label htmlFor="prod-codigo" className="form-label fw-semibold">
                Código Producto* (mín. 3)
              </label>
              <input
                id="prod-codigo"
                type="text"
                className={`form-control ${errores.codigo ? 'is-invalid' : ''}`}
                value={form.codigo}
                onChange={(e) => setForm({ ...form, codigo: e.target.value })}
              />
              {errores.codigo && <div className="invalid-feedback">{errores.codigo}</div>}
            </div>

            <div className="col-md-8">
              <label htmlFor="prod-nombre" className="form-label fw-semibold">
                Nombre* (máx. 100)
              </label>
              <input
                id="prod-nombre"
                type="text"
                maxLength="100"
                className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              />
              {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
            </div>

            <div className="col-12">
              <label htmlFor="prod-desc" className="form-label fw-semibold">
                Descripción (opcional, máx. 500)
              </label>
              <textarea
                id="prod-desc"
                rows="3"
                maxLength="500"
                className={`form-control ${errores.descripcion ? 'is-invalid' : ''}`}
                value={form.descripcion}
                onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
              ></textarea>
              {errores.descripcion && (
                <div className="invalid-feedback">{errores.descripcion}</div>
              )}
            </div>

            <div className="col-md-4">
              <label htmlFor="prod-precio" className="form-label fw-semibold">
                Precio* (0 = FREE)
              </label>
              <input
                id="prod-precio"
                type="number"
                min="0"
                step="any"
                className={`form-control ${errores.precio ? 'is-invalid' : ''}`}
                value={form.precio}
                onChange={(e) => setForm({ ...form, precio: e.target.value })}
              />
              {errores.precio && <div className="invalid-feedback">{errores.precio}</div>}
            </div>

            <div className="col-md-4">
              <label htmlFor="prod-stock" className="form-label fw-semibold">
                Stock* (entero ≥ 0)
              </label>
              <input
                id="prod-stock"
                type="number"
                min="0"
                step="1"
                className={`form-control ${errores.stock ? 'is-invalid' : ''}`}
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
              />
              {errores.stock && <div className="invalid-feedback">{errores.stock}</div>}
            </div>

            <div className="col-md-4">
              <label htmlFor="prod-critico" className="form-label fw-semibold">
                Stock Crítico (opcional)
              </label>
              <input
                id="prod-critico"
                type="number"
                min="0"
                step="1"
                className={`form-control ${errores.stockCritico ? 'is-invalid' : ''}`}
                value={form.stockCritico}
                onChange={(e) => setForm({ ...form, stockCritico: e.target.value })}
              />
              {errores.stockCritico && (
                <div className="invalid-feedback">{errores.stockCritico}</div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="prod-categoria" className="form-label fw-semibold">
                Categoría*
              </label>
              <select
                id="prod-categoria"
                className={`form-select ${errores.categoriaId ? 'is-invalid' : ''}`}
                value={form.categoriaId}
                onChange={(e) => setForm({ ...form, categoriaId: e.target.value })}
              >
                {categorias.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </select>
              {errores.categoriaId && (
                <div className="invalid-feedback">{errores.categoriaId}</div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="prod-imagen" className="form-label fw-semibold">
                Ruta Imagen (opcional)
              </label>
              <select
                id="prod-imagen"
                className="form-select"
                value={form.imagen}
                onChange={(e) => setForm({ ...form, imagen: e.target.value })}
              >
                <option value="/assets/img/banner.png">Banner Principal</option>
                <option value="/assets/img/banner2.png">Banner Ofertas</option>
                <option value="/assets/img/dino2.png">Dino Quest</option>
                <option value="/assets/img/Luna.png">Luna</option>
                <option value="/assets/img/pedro.png">Pedro</option>
                <option value="/assets/img/programador1.png">Programador</option>
                <option value="/assets/img/face-dino3.png">Face Dino</option>
              </select>
            </div>

            <div className="col-12">
              <div className="form-check">
                <input
                  id="prod-oferta"
                  type="checkbox"
                  className="form-check-input"
                  checked={form.enOferta}
                  onChange={(e) => setForm({ ...form, enOferta: e.target.checked })}
                />
                <label htmlFor="prod-oferta" className="form-check-label fw-semibold">
                  Marcar producto en Oferta
                </label>
              </div>
            </div>

            {form.enOferta && (
              <div className="col-md-6">
                <label htmlFor="prod-precio-ant" className="form-label fw-semibold">
                  Precio Anterior (referencia tachada)
                </label>
                <input
                  id="prod-precio-ant"
                  type="number"
                  min="0"
                  className="form-control"
                  value={form.precioAnterior}
                  onChange={(e) => setForm({ ...form, precioAnterior: e.target.value })}
                />
              </div>
            )}
          </div>

          <div className="mt-4 d-flex gap-2">
            <button type="submit" className="btn btn-primary fw-semibold">
              {esEdicion ? 'Guardar Cambios' : 'Crear Producto'}
            </button>
            <Link to="/admin/productos" className="btn btn-outline-secondary">
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}