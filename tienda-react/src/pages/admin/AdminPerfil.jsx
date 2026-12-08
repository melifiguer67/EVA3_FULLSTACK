import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { REGIONES_COMUNAS } from '../../data/RegionesComunas';

export default function AdminPerfil() {
  const { usuario, actualizarSesion } = useAuth();

  const [form, setForm] = useState({
    nombre: usuario?.nombre || '',
    apellidos: usuario?.apellidos || '',
    region: usuario?.region || REGIONES_COMUNAS[0].region,
    comuna: usuario?.comuna || REGIONES_COMUNAS[0].comunas[0],
    direccion: usuario?.direccion || ''
  });
  const [guardado, setGuardado] = useState(false);

  const comunasDisponibles =
    REGIONES_COMUNAS.find((r) => r.region === form.region)?.comunas || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.apellidos.trim() || !form.direccion.trim()) return;
    actualizarSesion(form);
    setGuardado(true);
  };

  return (
    <div style={{ maxWidth: '640px' }}>
      <h2 className="fw-bold text-primary-brand mb-3">Mi Perfil ({usuario?.tipoUsuario})</h2>

      {guardado && (
        <div className="alert alert-success py-2">
          Datos de perfil actualizados correctamente.
        </div>
      )}

      <div className="card p-4 shadow-sm">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label small text-muted">RUN</label>
            <input type="text" className="form-control bg-light" value={usuario?.run || ''} readOnly />
          </div>

          <div className="mb-3">
            <label className="form-label small text-muted">Correo Electrónico</label>
            <input
              type="text"
              className="form-control bg-light"
              value={usuario?.correo || ''}
              readOnly
            />
          </div>

          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label htmlFor="perf-nombre" className="form-label fw-semibold">
                Nombre
              </label>
              <input
                id="perf-nombre"
                type="text"
                className="form-control"
                value={form.nombre}
                onChange={(e) => {
                  setForm({ ...form, nombre: e.target.value });
                  setGuardado(false);
                }}
              />
            </div>

            <div className="col-md-6">
              <label htmlFor="perf-apellidos" className="form-label fw-semibold">
                Apellidos
              </label>
              <input
                id="perf-apellidos"
                type="text"
                className="form-control"
                value={form.apellidos}
                onChange={(e) => {
                  setForm({ ...form, apellidos: e.target.value });
                  setGuardado(false);
                }}
              />
            </div>

            <div className="col-md-6">
              <label htmlFor="perf-region" className="form-label fw-semibold">
                Región
              </label>
              <select
                id="perf-region"
                className="form-select"
                value={form.region}
                onChange={(e) => {
                  const nuevaReg = e.target.value;
                  const obj = REGIONES_COMUNAS.find((r) => r.region === nuevaReg);
                  setForm({
                    ...form,
                    region: nuevaReg,
                    comuna: obj ? obj.comunas[0] : ''
                  });
                  setGuardado(false);
                }}
              >
                {REGIONES_COMUNAS.map((r) => (
                  <option key={r.region} value={r.region}>
                    {r.region}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label htmlFor="perf-comuna" className="form-label fw-semibold">
                Comuna
              </label>
              <select
                id="perf-comuna"
                className="form-select"
                value={form.comuna}
                onChange={(e) => {
                  setForm({ ...form, comuna: e.target.value });
                  setGuardado(false);
                }}
              >
                {comunasDisponibles.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12">
              <label htmlFor="perf-dir" className="form-label fw-semibold">
                Dirección
              </label>
              <input
                id="perf-dir"
                type="text"
                className="form-control"
                value={form.direccion}
                onChange={(e) => {
                  setForm({ ...form, direccion: e.target.value });
                  setGuardado(false);
                }}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary fw-semibold">
            Guardar Cambios
          </button>
        </form>
      </div>
    </div>
  );
}