import { createContext, useContext, useState, useEffect } from 'react';
import { usuarioService, initDatabase } from '../services/storageService';

const AuthContext = createContext(null);
const SESSION_KEY = 'tienda_sesion_activa';

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    initDatabase();
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (usuario) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(usuario));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, [usuario]);

  const login = (correo, password) => {
    const encontrado = usuarioService.findByCorreo(correo);
    if (!encontrado || encontrado.password !== password) {
      return {
        ok: false,
        error: 'Correo o contraseña incorrectos.'
      };
    }
    const { password: _, ...usuarioSinClave } = encontrado;
    setUsuario(usuarioSinClave);
    return { ok: true, usuario: usuarioSinClave };
  };

  const registrar = (datosUsuario) => {
    const existente = usuarioService.findByCorreo(datosUsuario.correo);
    if (existente) {
      return {
        ok: false,
        error: 'Ya existe una cuenta registrada con este correo.'
      };
    }

    const nuevo = usuarioService.create({
      run: datosUsuario.run.trim().toUpperCase(),
      nombre: datosUsuario.nombre.trim(),
      apellidos: datosUsuario.apellidos.trim(),
      correo: datosUsuario.correo.trim().toLowerCase(),
      password: datosUsuario.password,
      fechaNacimiento: datosUsuario.fechaNacimiento || '',
      tipoUsuario: 'Cliente',
      region: datosUsuario.region,
      comuna: datosUsuario.comuna,
      direccion: datosUsuario.direccion.trim()
    });

    const { password: _, ...usuarioSinClave } = nuevo;
    setUsuario(usuarioSinClave);
    return { ok: true, usuario: usuarioSinClave };
  };

  const actualizarSesion = (datosActualizados) => {
    if (!usuario) return;
    const actualizado = usuarioService.update(usuario.id, datosActualizados);
    if (actualizado) {
      const { password: _, ...usuarioSinClave } = actualizado;
      setUsuario(usuarioSinClave);
    }
  };

  const logout = () => {
    setUsuario(null);
  };

  const rol = usuario?.tipoUsuario || null;

  const value = {
    usuario,
    isAuthenticated: Boolean(usuario),
    rol,
    isAdmin: rol === 'Administrador',
    isVendedor: rol === 'Vendedor',
    isCliente: rol === 'Cliente',
    canAccessAdmin: rol === 'Administrador' || rol === 'Vendedor',
    login,
    registrar,
    actualizarSesion,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de un AuthProvider');
  }
  return context;
}