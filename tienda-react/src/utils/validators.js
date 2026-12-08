const DOMINIOS_PERMITIDOS = ['@duoc.cl', '@profesor.duoc.cl', '@gmail.com'];

export function validarCorreoPermitido(correo) {
  if (!correo || !correo.trim()) {
    return 'El correo es requerido.';
  }
  const clean = correo.trim().toLowerCase();
  if (clean.length > 100) {
    return 'El correo no puede superar los 100 caracteres.';
  }
  const formatoBasico = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
  if (!formatoBasico) {
    return 'Ingrese un formato de correo válido.';
  }
  const dominioValido = DOMINIOS_PERMITIDOS.some((dom) => clean.endsWith(dom));
  if (!dominioValido) {
    return 'Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.';
  }
  return '';
}

export function validarRunChileno(run) {
  if (!run || !run.trim()) {
    return 'El RUN es requerido.';
  }
  const clean = run.trim().toUpperCase();
  if (clean.includes('.') || clean.includes('-')) {
    return 'Ingrese el RUN sin puntos ni guion (Ej: 19011022K).';
  }
  if (clean.length < 7 || clean.length > 9) {
    return 'El RUN debe tener entre 7 y 9 caracteres.';
  }
  if (!/^[0-9]+[0-9K]$/.test(clean)) {
    return 'El RUN contiene caracteres inválidos.';
  }

  const cuerpo = clean.slice(0, -1);
  const dvIngresado = clean.slice(-1);

  let suma = 0;
  let multiplicador = 2;
  for (let i = cuerpo.length - 1; i >= 0; i -= 1) {
    suma += Number(cuerpo[i]) * multiplicador;
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
  }

  const resto = 11 - (suma % 11);
  let dvEsperado = String(resto);
  if (resto === 11) dvEsperado = '0';
  if (resto === 10) dvEsperado = 'K';

  if (dvIngresado !== dvEsperado) {
    return 'El dígito verificador del RUN no es válido.';
  }
  return '';
}

export function validarLoginForm({ correo, password }) {
  const errores = {};
  const errCorreo = validarCorreoPermitido(correo);
  if (errCorreo) errores.correo = errCorreo;

  if (!password || !password.trim()) {
    errores.password = 'La contraseña es requerida.';
  } else if (password.length < 4 || password.length > 10) {
    errores.password = 'La contraseña debe tener entre 4 y 10 caracteres.';
  }
  return errores;
}

export function validarUsuarioForm(data, { esRegistro = false } = {}) {
  const errores = {};

  const errRun = validarRunChileno(data.run);
  if (errRun) errores.run = errRun;

  if (!data.nombre || !data.nombre.trim()) {
    errores.nombre = 'El nombre es requerido.';
  } else if (data.nombre.trim().length > 50) {
    errores.nombre = 'El nombre no puede superar los 50 caracteres.';
  }

  if (!data.apellidos || !data.apellidos.trim()) {
    errores.apellidos = 'Los apellidos son requeridos.';
  } else if (data.apellidos.trim().length > 100) {
    errores.apellidos = 'Los apellidos no pueden superar los 100 caracteres.';
  }

  const errCorreo = validarCorreoPermitido(data.correo);
  if (errCorreo) errores.correo = errCorreo;

  if (esRegistro || data.password) {
    if (!data.password || data.password.length < 4 || data.password.length > 10) {
      errores.password = 'La contraseña debe tener entre 4 y 10 caracteres.';
    }
    if (esRegistro && data.password !== data.confirmarPassword) {
      errores.confirmarPassword = 'Las contraseñas no coinciden.';
    }
  }

  if (!data.region) {
    errores.region = 'Seleccione una región.';
  }
  if (!data.comuna) {
    errores.comuna = 'Seleccione una comuna.';
  }
  if (!data.direccion || !data.direccion.trim()) {
    errores.direccion = 'La dirección es requerida.';
  } else if (data.direccion.trim().length > 300) {
    errores.direccion = 'La dirección no puede superar los 300 caracteres.';
  }

  return errores;
}

export function validarProductoForm(data) {
  const errores = {};

  if (!data.codigo || !data.codigo.trim()) {
    errores.codigo = 'El código del producto es requerido.';
  } else if (data.codigo.trim().length < 3) {
    errores.codigo = 'El código debe tener al menos 3 caracteres.';
  }

  if (!data.nombre || !data.nombre.trim()) {
    errores.nombre = 'El nombre es requerido.';
  } else if (data.nombre.trim().length > 100) {
    errores.nombre = 'El nombre no puede superar los 100 caracteres.';
  }

  if (data.descripcion && data.descripcion.length > 500) {
    errores.descripcion = 'La descripción no puede superar los 500 caracteres.';
  }

  if (data.precio === '' || data.precio === null || Number.isNaN(Number(data.precio))) {
    errores.precio = 'El precio es requerido.';
  } else if (Number(data.precio) < 0) {
    errores.precio = 'El precio no puede ser negativo (0 = FREE).';
  }

  if (data.stock === '' || data.stock === null || Number.isNaN(Number(data.stock))) {
    errores.stock = 'El stock es requerido.';
  } else if (!Number.isInteger(Number(data.stock)) || Number(data.stock) < 0) {
    errores.stock = 'El stock debe ser un número entero mayor o igual a 0.';
  }

  if (data.stockCritico !== '' && data.stockCritico !== null && data.stockCritico !== undefined) {
    if (!Number.isInteger(Number(data.stockCritico)) || Number(data.stockCritico) < 0) {
      errores.stockCritico = 'El stock crítico debe ser un número entero mayor o igual a 0.';
    }
  }

  if (!data.categoriaId) {
    errores.categoriaId = 'Seleccione una categoría.';
  }

  return errores;
}

export function validarContactoForm({ nombre, correo, comentario }) {
  const errores = {};

  if (!nombre || !nombre.trim()) {
    errores.nombre = 'El nombre es requerido.';
  } else if (nombre.trim().length > 100) {
    errores.nombre = 'El nombre no puede superar los 100 caracteres.';
  }

  const errCorreo = validarCorreoPermitido(correo);
  if (errCorreo) errores.correo = errCorreo;

  if (!comentario || !comentario.trim()) {
    errores.comentario = 'El comentario es requerido.';
  } else if (comentario.trim().length > 500) {
    errores.comentario = 'El comentario no puede superar los 500 caracteres.';
  }

  return errores;
}