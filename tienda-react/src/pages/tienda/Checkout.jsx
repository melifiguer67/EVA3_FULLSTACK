import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { REGIONES_COMUNAS } from '../../data/RegionesComunas';
import { ordenService } from '../../services/storageService';
import { validarCorreoPermitido } from '../../utils/validators';

export default function Checkout() {
  const navigate = useNavigate();
  const { usuario, isAuthenticated } = useAuth();
  const { items, total, limpiarCarrito } = useCart();

  const [form, setForm] = useState({
    nombre: '',
    apellidos: '',
    correo: '',
    calle: '',
    departamento: '',
    region: REGIONES_COMUNAS[0].region,
    comuna: REGIONES_COMUNAS[0].comunas[0],
    indicaciones: ''
  });

  const [errores, setErrores] = useState({});
  useEffect(() => {
    if (isAuthenticated && usuario) {
      const regionValida =
        REGIONES_COMUNAS.find((r) => r.region === usuario.region) || REGIONES_COMUNAS[0];
      const comunaValida = regionValida.comunas.includes(usuario.comuna)
        ? usuario.comuna
        : regionValida.comunas[0];

      setForm((prev) => ({
        ...prev,
        nombre: usuario.nombre || '',
        apellidos: usuario.apellidos || '',
        correo: usuario.correo || '',
        calle: usuario.direccion || '',
        region: regionValida.region,
        comuna: comunaValida
      }));
    }
  }, [isAuthenticated, usuario]);

  const comunasDisponibles =
    REGIONES_COMUNAS.find((r) => r.region === form.region)?.comunas || [];

  const handleRegionChange = (nuevaRegion) => {
    const objRegion = REGIONES_COMUNAS.find((r) => r.region === nuevaRegion);
    setForm((prev) => ({
      ...prev,
      region: nuevaRegion,
      comuna: objRegion ? objRegion.comunas[0] : ''
    }));
  };

  const validarFormulario = () => {
    const errs = {};
    if (!form.nombre.trim()) errs.nombre = 'El nombre es requerido.';
    if (!form.apellidos.trim()) errs.apellidos = 'Los apellidos son requeridos.';
    const errCorreo = validarCorreoPermitido(form.correo);
    if (errCorreo) errs.correo = errCorreo;
    if (!form.calle.trim()) errs.calle = 'La calle es requerida.';
    if (!form.region) errs.region = 'Seleccione una región.';
    if (!form.comuna) errs.comuna = 'Seleccione una comuna.';
    return errs;
  };

  const handleProcesarPago = (e, simularError = false) => {
    e.preventDefault();
    const errs = validarFormulario();
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;

    if (simularError) {
      navigate('/compra-error', {
        state: {
          cliente: form,
          items,
          total,
          motivo: 'Transacción rechazada por la pasarela de pago simulada.'
        }
      });
      return;
    }

    const resultado = ordenService.registrarCompra({
      usuarioId: usuario ? usuario.id : null,
      cliente: form,
      items,
      total
    });

    if (!resultado.ok) {
      navigate('/compra-error', {
        state: {
          cliente: form,
          items,
          total,
          motivo: resultado.error
        }
      });
      return;
    }

    limpiarCarrito();
    navigate(`/compra-exitosa/${resultado.orden.id}`);
  };

  if (items.length === 0) {
    return (
      <div className="container my-5">
        <div className="card p-5 text-center">
          <h4 className="text-primary-brand mb-3">No hay productos para pagar</h4>
          <p className="text-muted">Agrega productos a tu carrito antes de ir al checkout.</p>
          <div>
            <Link to="/productos" className="btn btn-primary">
              Ir a Productos
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-4" style={{ maxWidth: '920px' }}>
      <div className="card p-4 shadow-sm">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <div>
            <h3 className="fw-bold text-primary-brand mb-0">Carrito de compra</h3>
            <small className="text-muted">Completa la siguiente información</small>
          </div>
          <span className="badge bg-primary fs-6 px-3 py-2">
            Total a pagar: ${total.toLocaleString('es-CL')}
          </span>
        </div>

        {}
        <div className="table-responsive mb-4">
          <table className="table table-sm align-middle">
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.productoId}>
                  <td>
                    <img
                      src={item.imagen || '/assets/img/banner.png'}
                      alt={item.nombre}
                      width="40"
                      height="40"
                      className="rounded object-fit-cover"
                    />
                  </td>
                  <td>{item.nombre}</td>
                  <td>${item.precio.toLocaleString('es-CL')}</td>
                  <td>{item.cantidad}</td>
                  <td className="fw-semibold">
                    ${(item.precio * item.cantidad).toLocaleString('es-CL')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={(e) => handleProcesarPago(e, false)} noValidate>
          {}
          <h5 className="fw-bold text-primary-brand mb-1">Información del cliente</h5>
          <p className="small text-muted mb-3">
            {isAuthenticated
              ? 'Datos cargados automáticamente desde tu perfil de usuario.'
              : 'Completa tus datos de contacto para la boleta.'}
          </p>

          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <label htmlFor="chk-nombre" className="form-label fw-semibold">
                Nombre*
              </label>
              <input
                id="chk-nombre"
                type="text"
                className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              />
              {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="chk-apellidos" className="form-label fw-semibold">
                Apellidos*
              </label>
              <input
                id="chk-apellidos"
                type="text"
                className={`form-control ${errores.apellidos ? 'is-invalid' : ''}`}
                value={form.apellidos}
                onChange={(e) => setForm({ ...form, apellidos: e.target.value })}
              />
              {errores.apellidos && (
                <div className="invalid-feedback">{errores.apellidos}</div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="chk-correo" className="form-label fw-semibold">
                Correo*
              </label>
              <input
                id="chk-correo"
                type="email"
                className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
                value={form.correo}
                onChange={(e) => setForm({ ...form, correo: e.target.value })}
              />
              {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
            </div>
          </div>

          {}
          <h5 className="fw-bold text-primary-brand mb-1">
            Dirección de entrega de los productos
          </h5>
          <p className="small text-muted mb-3">Ingrese dirección de forma detallada</p>

          <div className="row g-3 mb-4">
            <div className="col-md-7">
              <label htmlFor="chk-calle" className="form-label fw-semibold">
                Calle*
              </label>
              <input
                id="chk-calle"
                type="text"
                className={`form-control ${errores.calle ? 'is-invalid' : ''}`}
                value={form.calle}
                onChange={(e) => setForm({ ...form, calle: e.target.value })}
              />
              {errores.calle && <div className="invalid-feedback">{errores.calle}</div>}
            </div>

            <div className="col-md-5">
              <label htmlFor="chk-depto" className="form-label fw-semibold">
                Departamento (opcional)
              </label>
              <input
                id="chk-depto"
                type="text"
                className="form-control"
                placeholder="Ej: 603"
                value={form.departamento}
                onChange={(e) => setForm({ ...form, departamento: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label htmlFor="chk-region" className="form-label fw-semibold">
                Región*
              </label>
              <select
                id="chk-region"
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
              <label htmlFor="chk-comuna" className="form-label fw-semibold">
                Comuna*
              </label>
              <select
                id="chk-comuna"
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
              <label htmlFor="chk-indicaciones" className="form-label fw-semibold">
                Indicaciones para la entrega (opcional)
              </label>
              <textarea
                id="chk-indicaciones"
                className="form-control"
                rows="2"
                placeholder="Ej: Entre calles, color del edificio, no tiene timbre."
                value={form.indicaciones}
                onChange={(e) => setForm({ ...form, indicaciones: e.target.value })}
              ></textarea>
            </div>
          </div>

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={(e) => handleProcesarPago(e, true)}
            >
              Simular Error de Pago
            </button>

            <button type="submit" className="btn btn-accent btn-lg fw-semibold">
              Pagar ahora ${total.toLocaleString('es-CL')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}