import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, rol } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(rol)) {
    // Si es Vendedor intentando entrar a ruta exclusiva de Admin, redirige a sus productos
    if (rol === 'Vendedor') {
      return <Navigate to="/admin/productos" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}