import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { validarLoginForm } from '../../utils/validators';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ correo: '', password: '' });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorGeneral('');
    const errs = validarLoginForm(form);
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;

    const res = login(form.correo, form.password);
    if (!res.ok) {
      setErrorGeneral(res.error);
      return;
    }

    if (res.usuario.tipoUsuario === 'Administrador' || res.usuario.tipoUsuario === 'Vendedor') {
      navigate('/admin');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="container my-5" style={{ maxWidth: '480px' }}>
      <div className="text-center mb-3">
        <img
          src="/assets/img/face-dino3.png"
          alt="Logo LevelUp Store"
          width="76"
          height="76"
          className="rounded-circle mb-2 object-fit-cover border border-primary"
        />
        <h4 className="fw-bold text-primary-brand">LevelUp Store</h4>
      </div>

      <div className="card p-4 shadow-sm">
        <h3 className="fw-bold text-center text-primary-brand mb-3">Inicio de Sesión</h3>

        {errorGeneral && (
          <div className="alert alert-danger py-2" role="alert">
            {errorGeneral}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="login-correo" className="form-label fw-semibold">
              CORREO
            </label>
            <input
              id="login-correo"
              type="email"
              maxLength="100"
              placeholder="usuario@duoc.cl"
              className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
              value={form.correo}
              onChange={(e) => setForm({ ...form, correo: e.target.value })}
            />
            {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
          </div>

          <div className="mb-4">
            <label htmlFor="login-password" className="form-label fw-semibold">
              CONTRASEÑA
            </label>
            <input
              id="login-password"
              type="password"
              maxLength="10"
              placeholder="4 a 10 caracteres"
              className={`form-control ${errores.password ? 'is-invalid' : ''}`}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            {errores.password && <div className="invalid-feedback">{errores.password}</div>}
          </div>

          <button type="submit" className="btn btn-primary w-100 fw-semibold mb-3">
            Iniciar sesión
          </button>

          <div className="text-center small">
            ¿No tienes cuenta?{' '}
            <Link to="/registro" className="fw-bold text-accent">
              Regístrate aquí
            </Link>
          </div>
        </form>

        <hr />
        <div className="small text-muted">
          <strong>Cuentas de prueba (clave: 123456):</strong>
          <ul className="mb-0 ps-3 mt-1">
            <li>Admin: <code>admin@duoc.cl</code></li>
            <li>Vendedor: <code>vendedor@profesor.duoc.cl</code></li>
            <li>Cliente: <code>pedro@gmail.com</code></li>
          </ul>
        </div>
      </div>
    </div>
  );
}