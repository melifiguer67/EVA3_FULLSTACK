import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { categoriaService } from '../../services/storageService';

export default function AdminCategoriaForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const esEdicion = Boolean(id);

  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    imagen: '/assets/img/banner.png'
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (esEdicion) {
      const cat = categoriaService.getById(id);
      if (cat) {
        setForm({
          nombre: cat.nombre || '',
          descripcion: cat.descripcion || '',
          imagen: cat.imagen || '/assets/img/banner.png'
        });
      }
    }
  }, [esEdicion, id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nombre.trim()) {
      setError('El nombre de la categoría es requerido.');
      return;
    }
    const payload = {
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim(),
      imagen: form.imagen
    };

    if (esEdicion) {
      categoriaService.update(id, payload);
    } else {
      categoriaService.create(payload);
    }
    navigate('/admin/categorias');
  };

  return (
    <div style={{ maxWidth: '600px' }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold text-primary-brand mb-0">
          {esEdicion ? 'Editar Categoría' : 'Nueva Categoría'}
        </h2>
        <Link to="/admin/categorias" className="btn btn-outline-primary btn-sm">
          Volver
        </Link>
      </div>

      <div className="card p-4 shadow-sm">
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="cat-nombre" className="form-label fw-semibold">
              Nombre*
            </label>
            <input
              id="cat-nombre"
              type="text"
              maxLength="60"
              className={`form-control ${error ? 'is-invalid' : ''}`}
              value={form.nombre}
              onChange={(e) => {
                setForm({ ...form, nombre: e.target.value });
                setError('');
              }}
            />
            {error && <div className="invalid-feedback">{error}</div>}
          </div>

          <div className="mb-3">
            <label htmlFor="cat-desc" className="form-label fw-semibold">
              Descripción
            </label>
            <textarea
              id="cat-desc"
              rows="3"
              maxLength="200"
              className="form-control"
              value={form.descripcion}
              onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
            ></textarea>
          </div>

          <div className="mb-4">
            <label htmlFor="cat-img" className="form-label fw-semibold">
              Imagen representativa
            </label>
            <select
              id="cat-img"
              className="form-select"
              value={form.imagen}
              onChange={(e) => setForm({ ...form, imagen: e.target.value })}
            >
              <option value="/assets/img/banner.png">Banner 1</option>
              <option value="/assets/img/banner2.png">Banner 2</option>
              <option value="/assets/img/dino2.png">Dino</option>
              <option value="/assets/img/Luna.png">Luna</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary fw-semibold">
            {esEdicion ? 'Actualizar Categoría' : 'Crear Categoría'}
          </button>
        </form>
      </div>
    </div>
  );
}