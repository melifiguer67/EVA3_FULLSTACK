import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { REGIONES_COMUNAS } from '../../data/RegionesComunas';
import { validarUsuarioForm } from '../../utils/validators';

export default function Registro() {
  const navigate = useNavigate();
  const { registrar } = useAuth();

  const [form, setForm] = useState({
    run: '',
    nombre: '',
    apellidos: '',
    correo: '',
    password: '',
    confirmarPassword: '',
    fechaNacimiento: '',
    region: REGIONES_COMUNAS[0].region,
    comuna: REGIONES_COMUNAS[0].comunas[0],
    direccion: ''
  });

  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');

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
    setErrorGeneral('');
    const errs = validarUsuarioForm(form, { esRegistro: true });
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;

    const res = registrar(form);
    if (!res.ok) {
      setErrorGeneral(res.error);
      return;
    }

    navigate('/');
  };

  return (
    <div className="container my-4" style={{ maxWidth: '680px' }}>
      <div className="card p-4 shadow-sm">
        <h3 className="fw-bold text-center text-primary-brand mb-3">Registro de Usuario</h3>

        {errorGeneral && (
          <div className="alert alert-danger py-2" role="alert">
            {errorGeneral}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="reg-run" className="form-label fw-semibold">
                RUN (sin puntos ni guion)*
              </label>
              <input
                id="reg-run"
                type="text"
                maxLength="9"
                placeholder="Ej: 19011022K"
                className={`form-control ${errores.run ? 'is-invalid' : ''}`}
                value={form.run}
                onChange={(e) => setForm({ ...form, run: e.target.value })}
              />
              {errores.run && <div className="invalid-feedback">{errores.run}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="reg-fecha" className="form-label fw-semibold">
                FECHA NACIMIENTO (opcional)
              </label>
              <input
                id="reg-fecha"
                type="date"
                className="form-control"
                value={form.fechaNacimiento}
                onChange={(e) => setForm({ ...form, fechaNacimiento: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label htmlFor="reg-nombre" className="form-label fw-semibold">
                NOMBRE*
              </label>
              <input
                id="reg-nombre"
                type="text"
                maxLength="50"
                className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              />
              {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="reg-apellidos" className="form-label fw-semibold">
                APELLIDOS*
              </label>
              <input
                id="reg-apellidos"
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

            <div className="col-12">
              <label htmlFor="reg-correo" className="form-label fw-semibold">
                CORREO* (@duoc.cl, @profesor.duoc.cl o @gmail.com)
              </label>
              <input
                id="reg-correo"
                type="email"
                maxLength="100"
                className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
                value={form.correo}
                onChange={(e) => setForm({ ...form, correo: e.target.value })}
              />
              {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="reg-pass" className="form-label fw-semibold">
                CONTRASEÑA* (4 a 10 caracteres)
              </label>
              <input
                id="reg-pass"
                type="password"
                maxLength="10"
                className={`form-control ${errores.password ? 'is-invalid' : ''}`}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              {errores.password && <div className="invalid-feedback">{errores.password}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="reg-pass2" className="form-label fw-semibold">
                CONFIRMAR CONTRASEÑA*
              </label>
              <input
                id="reg-pass2"
                type="password"
                maxLength="10"
                className={`form-control ${errores.confirmarPassword ? 'is-invalid' : ''}`}
                value={form.confirmarPassword}
                onChange={(e) => setForm({ ...form, confirmarPassword: e.target.value })}
              />
              {errores.confirmarPassword && (
                <div className="invalid-feedback">{errores.confirmarPassword}</div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="reg-region" className="form-label fw-semibold">
                REGIÓN*
              </label>
              <select
                id="reg-region"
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

            <div className="col-md-6">
              <label htmlFor="reg-comuna" className="form-label fw-semibold">
                COMUNA*
              </label>
              <select
                id="reg-comuna"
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
              <label htmlFor="reg-direccion" className="form-label fw-semibold">
                DIRECCIÓN*
              </label>
              <input
                id="reg-direccion"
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

          <button type="submit" className="btn btn-primary w-100 fw-semibold mt-4 mb-3">
            REGISTRAR
          </button>

          <div className="text-center small">
            ¿Ya tienes una cuenta?{' '}
            <Link to="/login" className="fw-bold text-accent">
              Inicia sesión
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}