import { Routes, Route, Navigate } from 'react-router-dom';
import TiendaLayout from '../layouts/TiendaLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from './ProtectedRoute';

// Vistas Públicas de la Tienda
import Home from '../pages/tienda/Home';
import Productos from '../pages/tienda/Productos';
import DetalleProducto from '../pages/tienda/DetalleProducto';
import Categorias from '../pages/tienda/Categorias';
import Ofertas from '../pages/tienda/Ofertas';
import Carrito from '../pages/tienda/Carrito';
import Checkout from '../pages/tienda/Checkout';
import CompraExitosa from '../pages/tienda/CompraExitosa';
import CompraError from '../pages/tienda/CompraError';
import Login from '../pages/tienda/Login';
import Registro from '../pages/tienda/Registro';
import Nosotros from '../pages/tienda/Nosotros';
import Blogs from '../pages/tienda/Blogs';
import DetalleBlog from '../pages/tienda/DetalleBlog';
import Contacto from '../pages/tienda/Contacto';

// Vistas del Panel Administrativo
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminProductos from '../pages/admin/AdminProductos';
import AdminProductoForm from '../pages/admin/AdminProductoForm';
import AdminCategorias from '../pages/admin/AdminCategorias';
import AdminCategoriaForm from '../pages/admin/AdminCategoriaForm';
import AdminUsuarios from '../pages/admin/AdminUsuarios';
import AdminUsuarioForm from '../pages/admin/AdminUsuarioForm';
import AdminUsuarioHistorial from '../pages/admin/AdminUsuarioHistorial';
import AdminOrdenes from '../pages/admin/AdminOrdenes';
import AdminOrdenDetalle from '../pages/admin/AdminOrdenDetalle';
import AdminReportes from '../pages/admin/AdminReportes';
import AdminPerfil from '../pages/admin/AdminPerfil';

export default function AppRouter() {
  return (
    <Routes>
      {/* Rutas Públicas de la Tienda */}
      <Route element={<TiendaLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/productos/:id" element={<DetalleProducto />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/categorias/:categoriaId" element={<Categorias />} />
        <Route path="/ofertas" element={<Ofertas />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/compra-exitosa/:ordenId" element={<CompraExitosa />} />
        <Route path="/compra-error" element={<CompraError />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:id" element={<DetalleBlog />} />
        <Route path="/contacto" element={<Contacto />} />
      </Route>

      {/* Rutas Protegidas: Administrador y Vendedor */}
      <Route element={<ProtectedRoute allowedRoles={['Administrador', 'Vendedor']} />}>
        <Route element={<AdminLayout />}>
          {/* Accesibles tanto por Administrador como por Vendedor */}
          <Route path="/admin/productos" element={<AdminProductos modo="todos" />} />
          <Route path="/admin/productos/criticos" element={<AdminProductos modo="criticos" />} />
          <Route path="/admin/productos/reporte" element={<AdminProductos modo="reporte" />} />
          <Route path="/admin/ordenes" element={<AdminOrdenes />} />
          <Route path="/admin/ordenes/:id" element={<AdminOrdenDetalle />} />

          {/* Rutas Exclusivas de Administrador */}
          <Route element={<ProtectedRoute allowedRoles={['Administrador']} />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/productos/nuevo" element={<AdminProductoForm />} />
            <Route path="/admin/productos/editar/:id" element={<AdminProductoForm />} />
            <Route path="/admin/categorias" element={<AdminCategorias />} />
            <Route path="/admin/categorias/nueva" element={<AdminCategoriaForm />} />
            <Route path="/admin/categorias/editar/:id" element={<AdminCategoriaForm />} />
            <Route path="/admin/usuarios" element={<AdminUsuarios />} />
            <Route path="/admin/usuarios/nuevo" element={<AdminUsuarioForm />} />
            <Route path="/admin/usuarios/editar/:id" element={<AdminUsuarioForm />} />
            <Route path="/admin/usuarios/:id/historial" element={<AdminUsuarioHistorial />} />
            <Route path="/admin/reportes" element={<AdminReportes />} />
            <Route path="/admin/perfil" element={<AdminPerfil />} />
          </Route>
        </Route>
      </Route>

      {/* Redirección por defecto */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}