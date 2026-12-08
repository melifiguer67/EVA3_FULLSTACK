import { createContext, useContext, useState, useEffect } from 'react';
import { productoService } from '../services/storageService';

const CartContext = createContext(null);
const CART_KEY = 'tienda_carrito';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [cuponAplicado, setCuponAplicado] = useState('');
  const [descuentoPorcentaje, setDescuentoPorcentaje] = useState(0);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const agregarAlCarrito = (producto, cantidad = 1) => {
    const prodActual = productoService.getById(producto.id) || producto;
    const stockDisponible = Number(prodActual.stock ?? 0);

    if (stockDisponible <= 0) {
      return { ok: false, mensaje: 'Producto sin stock disponible.' };
    }

    let resultado = { ok: true, mensaje: 'Producto añadido al carrito.' };

    setItems((prev) => {
      const existente = prev.find((i) => i.productoId === prodActual.id);
      if (existente) {
        const nuevaCantidad = existente.cantidad + cantidad;
        if (nuevaCantidad > stockDisponible) {
          resultado = {
            ok: false,
            mensaje: `Solo quedan ${stockDisponible} unidades disponibles.`
          };
          return prev;
        }
        return prev.map((i) =>
          i.productoId === prodActual.id ? { ...i, cantidad: nuevaCantidad } : i
        );
      }

      if (cantidad > stockDisponible) {
        resultado = {
          ok: false,
          mensaje: `Solo quedan ${stockDisponible} unidades disponibles.`
        };
        return prev;
      }

      return [
        ...prev,
        {
          productoId: prodActual.id,
          codigo: prodActual.codigo,
          nombre: prodActual.nombre,
          precio: Number(prodActual.precio),
          imagen: prodActual.imagen,
          cantidad
        }
      ];
    });

    return resultado;
  };

  const actualizarCantidad = (productoId, nuevaCantidad) => {
    if (nuevaCantidad <= 0) {
      eliminarDelCarrito(productoId);
      return { ok: true };
    }

    const prodActual = productoService.getById(productoId);
    const stockMax = prodActual ? Number(prodActual.stock) : 99;

    if (nuevaCantidad > stockMax) {
      return { ok: false, mensaje: `Stock máximo disponible: ${stockMax}.` };
    }

    setItems((prev) =>
      prev.map((item) =>
        item.productoId === productoId ? { ...item, cantidad: nuevaCantidad } : item
      )
    );
    return { ok: true };
  };

  const eliminarDelCarrito = (productoId) => {
    setItems((prev) => prev.filter((item) => item.productoId !== productoId));
  };

  const limpiarCarrito = () => {
    setItems([]);
    setCuponAplicado('');
    setDescuentoPorcentaje(0);
  };

  const aplicarCupon = (codigo) => {
    const clean = String(codigo || '').trim().toUpperCase();
    if (clean === 'DUOC10' || clean === 'GAMER10') {
      setCuponAplicado(clean);
      setDescuentoPorcentaje(10);
      return { ok: true, mensaje: 'Cupón aplicado: 10% de descuento.' };
    }
    setCuponAplicado('');
    setDescuentoPorcentaje(0);
    return { ok: false, mensaje: 'Cupón inválido. Prueba con DUOC10.' };
  };

  const cantidadTotal = items.reduce((acc, item) => acc + item.cantidad, 0);
  const subtotal = items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const montoDescuento = Math.round((subtotal * descuentoPorcentaje) / 100);
  const total = Math.max(0, subtotal - montoDescuento);

  const value = {
    items,
    cantidadTotal,
    subtotal,
    cuponAplicado,
    descuentoPorcentaje,
    montoDescuento,
    total,
    agregarAlCarrito,
    actualizarCantidad,
    eliminarDelCarrito,
    limpiarCarrito,
    aplicarCupon
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe utilizarse dentro de un CartProvider');
  }
  return context;
}