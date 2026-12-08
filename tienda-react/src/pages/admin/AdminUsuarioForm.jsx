import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { REGIONES_COMUNAS } from '../../data/RegionesComunas';
import { usuarioService } from '../../services/storageService';
import { validarUsuarioForm } from '../../utils/validators';

export default function AdminUsuarioForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const esEdicion = Boolean(id);

  const [form, setForm] = useState({
    run: '',
    nombre: '',
    apellidos: '',
    correo: '',
    password: '',
    fechaNacimiento: '',
    tipoUsuario: 'Cliente',
    region: REGIONES_COMUNAS[0].region,
    comuna: REGIONES_COMUNAS[0].comunas[0],
    direccion: ''
  });

  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (esEdicion) {
      const u = usuarioService.getById(id);
      if (u) {
        setForm({
          run: u.run || '',
          nombre: u.nombre || '',
          apellidos: u.apellidos || '',
          correo: u.correo || '',
          password: '',
          fechaNacimiento: u.fechaNacimiento || '',
          tipoUsuario: u.tipoUsuario || 'Cliente',
          region: u.region || REGIONES_COMUNAS[0].region,
          comuna: u.comuna || REGIONES_COMUNAS[0].comunas[0],
          direccion: u.direccion || ''
        });
      }
    }
  }, [esEdicion, id]);

  const comunasDisponibles =
    REGIONES_COMUNAS.find((r) => r.region === form.region)?.comunas || [];

  const handleRegionChange = (nuevaRegion) => {
    const obj = REGIONES_COMUNAS.find((r) => r.region === nuevaRegion);
    setForm((prev) => ({
      ...prev,
      region: nuevaRegion,
      comuna: obj ? obj.comunas[0] : ''
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validarUsuarioForm(form, { esRegistro: !esEdicion });
    // En creación desde admin no exigimos confirmarPassword, solo password
    if (!esEdicion) delete errs.confirmarPassword;
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;

    const payload = {
      run: form.run.trim().toUpperCase(),
      nombre: form.nombre.trim(),
      apellidos: form.apellidos.trim(),
      correo: form.correo.trim().toLowerCase(),
      fechaNacimiento: form.fechaNacimiento,
      tipoUsuario: form.tipoUsuario,
      region: form.region,
      comuna: form.comuna,
      direccion: form.direccion.trim()
    };

    if (form.password) {
      payload.password = form.password;
    }

    if (esEdicion) {
      usuarioService.update(id, payload);
    } else {
      usuarioService.create(payload);
    }

    navigate('/admin/usuarios');
  };

  return (
    <div style={{ maxWidth: '760px' }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold text-primary-brand mb-0">
          {esEdicion ? 'Editar Usuario' : 'Nuevo Usuario'}
        </h2>
        <Link to="/admin/usuarios" className="btn btn-outline-primary btn-sm">
          Volver
        </Link>
      </div>

      <div className="card p-4 shadow-sm">
        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="usr-run" className="form-label fw-semibold">
                RUN* (sin puntos ni guion)
              </label>
              <input
                id="usr-run"
                type="text"
                maxLength="9"
                className={`form-control ${errores.run ? 'is-invalid' : ''}`}
                value={form.run}
                onChange={(e) => setForm({ ...form, run: e.target.value })}
              />
              {errores.run && <div className="invalid-feedback">{errores.run}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="usr-tipo" className="form-label fw-semibold">
                Tipo de Usuario*
              </label>
              <select
                id="usr-tipo"
                className="form-select"
                value={form.tipoUsuario}
                onChange={(e) => setForm({ ...form, tipoUsuario: e.target.value })}
              >
                <option value="Administrador">Administrador</option>
                <option value="Vendedor">Vendedor</option>
                <option value="Cliente">Cliente</option>
              </select>
            </div>

            <div className="col-md-6">
              <label htmlFor="usr-nombre" className="form-label fw-semibold">
                Nombre*
              </label>
              <input
                id="usr-nombre"
                type="text"
                maxLength="50"
                className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              />
              {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="usr-apellidos" className="form-label fw-semibold">
                Apellidos*
              </label>
              <input
                id="usr-apellidos"
                type="text"
                maxLength="100"
                className={`form-control ${errores.apellidos ? 'is-invalid' : ''}`}
                value={form.apellidos}
                onChange={(e) => setForm({ ...form, apellidos: e.target.value })}
              />
              {errores.apellidos && (
                <div className="invalid-feedback">{errores.apellidos}</div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="usr-correo" className="form-label fw-semibold">
                Correo*
              </label>
              <input
                id="usr-correo"
                type="email"
                maxLength="100"
                className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
                value={form.correo}
                onChange={(e) => setForm({ ...form, correo: e.target.value })}
              />
              {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="usr-pass" className="form-label fw-semibold">
                Contraseña {esEdicion ? '(dejar vacío para mantener)' : '*'}
              </label>
              <input
                id="usr-pass"
                type="password"
                maxLength="10"
                className={`form-control ${errores.password ? 'is-invalid' : ''}`}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              {errores.password && <div className="invalid-feedback">{errores.password}</div>}
            </div>

            <div className="col-md-4">
              <label htmlFor="usr-fecha" className="form-label fw-semibold">
                Fecha Nacimiento
              </label>
              <input
                id="usr-fecha"
                type="date"
                className="form-control"
                value={form.fechaNacimiento}
                onChange={(e) => setForm({ ...form, fechaNacimiento: e.target.value })}
              />
            </div>

            <div className="col-md-4">
              <label htmlFor="usr-region" className="form-label fw-semibold">
                Región*
              </label>
              <select
                id="usr-region"
                className="form-select"
                value={form.region}
                onChange={(e) => handleRegionChange(e.target.value)}
              >
                {REGIONES_COMUNAS.map((r) => (
                  <option key={r.region} value={r.region}>
                    {r.region}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label htmlFor="usr-comuna" className="form-label fw-semibold">
                Comuna*
              </label>
              <select
                id="usr-comuna"
                className="form-select"
                value={form.comuna}
                onChange={(e) => setForm({ ...form, comuna: e.target.value })}
              >
                {comunasDisponibles.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12">
              <label htmlFor="usr-direccion" className="form-label fw-semibold">
                Dirección*
              </label>
              <input
                id="usr-direccion"
                type="text"
                maxLength="300"
                className={`form-control ${errores.direccion ? 'is-invalid' : ''}`}
                value={form.direccion}
                onChange={(e) => setForm({ ...form, direccion: e.target.value })}
              />
              {errores.direccion && (
                <div className="invalid-feedback">{errores.direccion}</div>
              )}
            </div>
          </div>

          <div className="mt-4 d-flex gap-2">
            <button type="submit" className="btn btn-primary fw-semibold">
              {esEdicion ? 'Actualizar Usuario' : 'Crear Usuario'}
            </button>
            <Link to="/admin/usuarios" className="btn btn-outline-secondary">
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}