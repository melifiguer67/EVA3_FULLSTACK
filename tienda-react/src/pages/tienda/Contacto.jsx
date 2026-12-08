import { useState } from 'react';
import { contactoService } from '../../services/storageService';
import { validarContactoForm } from '../../utils/validators';

export default function Contacto() {
  const [form, setForm] = useState({
    nombre: '',
    correo: '',
    comentario: ''
  });
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validarContactoForm(form);
    setErrores(errs);

    if (Object.keys(errs).length > 0) {
      setEnviado(false);
      return;
    }

    contactoService.create({
      nombre: form.nombre.trim(),
      correo: form.correo.trim().toLowerCase(),
      comentario: form.comentario.trim(),
      fecha: new Date().toISOString().split('T')[0]
    });

    setForm({ nombre: '', correo: '', comentario: '' });
    setEnviado(true);
  };

  return (
    <div className="container my-4" style={{ maxWidth: '640px' }}>
      <div className="text-center mb-3">
        <img
          src="/assets/img/face-dino3.png"
          alt="Logo Empresa"
          width="72"
          height="72"
          className="rounded-circle mb-2 object-fit-cover border border-primary"
        />
        <h4 className="fw-bold text-primary-brand">LevelUp Store</h4>
      </div>

      <div className="card p-4 shadow-sm">
        <h3 className="fw-bold text-center text-primary-brand mb-3">
          FORMULARIO DE CONTACTOS
        </h3>

        {enviado && (
          <div className="alert alert-success" role="alert">
            ¡Mensaje enviado correctamente! Nuestro equipo te responderá a la brevedad.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="contacto-nombre" className="form-label fw-semibold">
              NOMBRE COMPLETO
            </label>
            <input
              id="contacto-nombre"
              type="text"
              maxLength="100"
              className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
              value={form.nombre}
              onChange={(e) => {
                setForm({ ...form, nombre: e.target.value });
                setEnviado(false);
              }}
            />
            {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
          </div>

          <div className="mb-3">
            <label htmlFor="contacto-correo" className="form-label fw-semibold">
              CORREO
            </label>
            <input
              id="contacto-correo"
              type="email"
              maxLength="100"
              placeholder="ejemplo@duoc.cl"
              className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
              value={form.correo}
              onChange={(e) => {
                setForm({ ...form, correo: e.target.value });
                setEnviado(false);
              }}
            />
            {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
          </div>

          <div className="mb-4">
            <label htmlFor="contacto-comentario" className="form-label fw-semibold">
              CONTENIDO ({form.comentario.length}/500)
            </label>
            <textarea
              id="contacto-comentario"
              rows="4"
              maxLength="500"
              className={`form-control ${errores.comentario ? 'is-invalid' : ''}`}
              value={form.comentario}
              onChange={(e) => {
                setForm({ ...form, comentario: e.target.value });
                setEnviado(false);
              }}
            ></textarea>
            {errores.comentario && (
              <div className="invalid-feedback">{errores.comentario}</div>
            )}
          </div>

          <div className="text-center">
            <button type="submit" className="btn btn-primary px-4 fw-semibold">
              ENVIAR MENSAJE
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}