import { Routes, Route, Navigate, Link } from 'react-router-dom';
import TiendaLayout from '../layouts/TiendaLayout';
import Home from '../pages/tienda/Home';
import Productos from '../pages/tienda/Productos';
import DetalleProducto from '../pages/tienda/DetalleProducto';
import Categorias from '../pages/tienda/Categorias';
import Ofertas from '../pages/tienda/Ofertas';

function VistaTemporal({ titulo }) {
  return (
    <div className="container py-5">
      <div className="card p-4 shadow-sm">
        <h2 className="text-primary-brand mb-3">{titulo}</h2>
        <p className="mb-3">
          Vista pendiente de migración en la siguiente etapa.
        </p>
        <div>
          <Link to="/" className="btn btn-primary me-2">
            Ir a Inicio
          </Link>
          <Link to="/admin" className="btn btn-accent">
            Ir a Admin
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AppRouter() {
  return (
    <Routes>
      {}
      <Route element={<TiendaLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/productos/:id" element={<DetalleProducto />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/categorias/:categoriaId" element={<Categorias />} />
        <Route path="/ofertas" element={<Ofertas />} />
        <Route path="/carrito" element={<VistaTemporal titulo="Carrito de Compras" />} />
        <Route path="/checkout" element={<VistaTemporal titulo="Checkout / Finalizar Compra" />} />
        <Route path="/compra-exitosa/:ordenId" element={<VistaTemporal titulo="Compra Exitosa" />} />
        <Route path="/compra-error" element={<VistaTemporal titulo="Error en el Pago" />} />
        <Route path="/login" element={<VistaTemporal titulo="Iniciar Sesión" />} />
        <Route path="/registro" element={<VistaTemporal titulo="Registro de Usuario" />} />
        <Route path="/nosotros" element={<VistaTemporal titulo="Nosotros" />} />
        <Route path="/blogs" element={<VistaTemporal titulo="Blog y Noticias" />} />
        <Route path="/blogs/:id" element={<VistaTemporal titulo="Detalle de Blog" />} />
        <Route path="/contacto" element={<VistaTemporal titulo="Contacto" />} />
      </Route>

      {}
      <Route path="/admin" element={<VistaTemporal titulo="Admin - Dashboard" />} />
      <Route path="/admin/productos" element={<VistaTemporal titulo="Admin - Productos" />} />
      <Route path="/admin/productos/nuevo" element={<VistaTemporal titulo="Admin - Nuevo Producto" />} />
      <Route path="/admin/productos/editar/:id" element={<VistaTemporal titulo="Admin - Editar Producto" />} />
      <Route path="/admin/productos/criticos" element={<VistaTemporal titulo="Admin - Stock Crítico" />} />
      <Route path="/admin/productos/reporte" element={<VistaTemporal titulo="Admin - Reporte Productos" />} />
      <Route path="/admin/categorias" element={<VistaTemporal titulo="Admin - Categorías" />} />
      <Route path="/admin/categorias/nueva" element={<VistaTemporal titulo="Admin - Nueva Categoría" />} />
      <Route path="/admin/categorias/editar/:id" element={<VistaTemporal titulo="Admin - Editar Categoría" />} />
      <Route path="/admin/usuarios" element={<VistaTemporal titulo="Admin - Usuarios" />} />
      <Route path="/admin/usuarios/nuevo" element={<VistaTemporal titulo="Admin - Nuevo Usuario" />} />
      <Route path="/admin/usuarios/editar/:id" element={<VistaTemporal titulo="Admin - Editar Usuario" />} />
      <Route path="/admin/usuarios/:id/historial" element={<VistaTemporal titulo="Admin - Historial Usuario" />} />
      <Route path="/admin/ordenes" element={<VistaTemporal titulo="Admin - Órdenes / Boletas" />} />
      <Route path="/admin/ordenes/:id" element={<VistaTemporal titulo="Admin - Detalle Boleta" />} />
      <Route path="/admin/reportes" element={<VistaTemporal titulo="Admin - Reportes Generales" />} />
      <Route path="/admin/perfil" element={<VistaTemporal titulo="Admin - Perfil" />} />

      {}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}