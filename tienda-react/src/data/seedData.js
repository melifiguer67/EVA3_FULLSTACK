export const SEED_CATEGORIAS = [
  {
    id: 2001,
    nombre: 'Acción y Aventura',
    descripcion: 'Mundos abiertos, exploración y combates épicos.',
    imagen: '/assets/img/banner.png'
  },
  {
    id: 2002,
    nombre: 'RPG y Estrategia',
    descripcion: 'Historias profundas, progresión de personajes y táctica.',
    imagen: '/assets/img/banner2.png'
  },
  {
    id: 2003,
    nombre: 'Indie y Plataformas',
    descripcion: 'Joyas independientes con mecánicas creativas y arte único.',
    imagen: '/assets/img/dino2.png'
  },
  {
    id: 2004,
    nombre: 'Accesorios Gamer',
    descripcion: 'Periféricos, coleccionables y equipamiento para tu setup.',
    imagen: '/assets/img/Luna.png'
  }
];

export const SEED_PRODUCTOS = [
  {
    id: 1001,
    codigo: 'PRD001',
    nombre: 'Dino Quest: Era Jurásica',
    descripcion: 'Aventura de supervivencia y exploración en un mundo prehistórico lleno de secretos.',
    precio: 29990,
    precioAnterior: 39990,
    enOferta: true,
    stock: 15,
    stockCritico: 5,
    categoriaId: 2001,
    imagen: '/assets/img/dino2.png'
  },
  {
    id: 1002,
    codigo: 'PRD002',
    nombre: 'Crónicas de Luna',
    descripcion: 'RPG narrativo por turnos con estética fantástica y decisiones que alteran el final.',
    precio: 24990,
    precioAnterior: null,
    enOferta: false,
    stock: 4,
    stockCritico: 5,
    categoriaId: 2002,
    imagen: '/assets/img/Luna.png'
  },
  {
    id: 1003,
    codigo: 'PRD003',
    nombre: 'Code Runner 2099',
    descripcion: 'Plataformas cyberpunk de alta velocidad desarrollado por talento indie.',
    precio: 12990,
    precioAnterior: 19990,
    enOferta: true,
    stock: 22,
    stockCritico: 5,
    categoriaId: 2003,
    imagen: '/assets/img/programador1.png'
  },
  {
    id: 1004,
    codigo: 'PRD004',
    nombre: 'Pack Iniciación Free-to-Play',
    descripcion: 'Edición digital gratuita de prueba con acceso al modo historia inicial.',
    precio: 0,
    precioAnterior: 9990,
    enOferta: true,
    stock: 50,
    stockCritico: 10,
    categoriaId: 2003,
    imagen: '/assets/img/face-dino3.png'
  },
  {
    id: 1005,
    codigo: 'PRD005',
    nombre: 'Figura Coleccionable Pedro Dev',
    descripcion: 'Edición limitada de escritorio para desarrolladores y gamers.',
    precio: 18500,
    precioAnterior: null,
    enOferta: false,
    stock: 2,
    stockCritico: 3,
    categoriaId: 2004,
    imagen: '/assets/img/pedro.png'
  },
  {
    id: 1006,
    codigo: 'PRD006',
    nombre: 'Mousepad XL Edición Especial',
    descripcion: 'Superficie microtexturizada de alta precisión con base antideslizante.',
    precio: 14990,
    precioAnterior: 19990,
    enOferta: true,
    stock: 9,
    stockCritico: 4,
    categoriaId: 2004,
    imagen: '/assets/img/banner.png'
  }
];

export const SEED_USUARIOS = [
  {
    id: 3301,
    run: '19011022K',
    nombre: 'Admin',
    apellidos: 'Sistema Duoc',
    correo: 'admin@duoc.cl',
    password: '123456',
    fechaNacimiento: '1995-05-15',
    tipoUsuario: 'Administrador',
    region: 'Región Metropolitana de Santiago',
    comuna: 'La Cisterna',
    direccion: 'Gran Avenida 8500'
  },
  {
    id: 3302,
    run: '184561234',
    nombre: 'Camila',
    apellidos: 'Rojas Vendedora',
    correo: 'vendedor@profesor.duoc.cl',
    password: '123456',
    fechaNacimiento: '1992-08-20',
    tipoUsuario: 'Vendedor',
    region: 'Región Metropolitana de Santiago',
    comuna: 'Providencia',
    direccion: 'Av. Providencia 1234'
  },
  {
    id: 3312,
    run: '201234567',
    nombre: 'Pedro',
    apellidos: 'Pérez Cliente',
    correo: 'pedro@gmail.com',
    password: '123456',
    fechaNacimiento: '2001-11-03',
    tipoUsuario: 'Cliente',
    region: 'Región Metropolitana de Santiago',
    comuna: 'Cerrillos',
    direccion: 'Los Crisantemos, Edificio Norte, Depto 603'
  }
];

export const SEED_ORDENES = [
  {
    id: 10001,
    codigo: 'ORDER10001',
    fecha: '2026-11-28',
    estado: 'Completada',
    usuarioId: 3312,
    cliente: {
      nombre: 'Pedro',
      apellidos: 'Pérez Cliente',
      correo: 'pedro@gmail.com',
      calle: 'Los Crisantemos, Edificio Norte',
      departamento: 'Depto 603',
      region: 'Región Metropolitana de Santiago',
      comuna: 'Cerrillos',
      indicaciones: 'Dejar con conserje si no hay respuesta.'
    },
    items: [
      {
        productoId: 1001,
        nombre: 'Dino Quest: Era Jurásica',
        precio: 29990,
        cantidad: 1,
        imagen: '/assets/img/dino2.png'
      }
    ],
    total: 29990
  }
];

export const SEED_BLOGS = [
  {
    id: 1,
    titulo: 'Lanzamiento de Dino Quest y el auge del desarrollo indie',
    resumen: 'Conoce cómo un equipo de jóvenes desarrolladores creó una aventura prehistórica con estética única.',
    contenido:
      'El desarrollo de videojuegos independientes ha crecido exponencialmente en los últimos años. Con motores accesibles y comunidades activas, títulos como Dino Quest demuestran que una jugabilidad sólida y una dirección de arte cuidada pueden competir con grandes producciones. En este artículo repasamos el proceso creativo, las mecánicas de supervivencia y los próximos contenidos descargables que llegarán a nuestra tienda.',
    fecha: '2026-11-15',
    autor: 'Equipo Editorial',
    imagen: '/assets/img/dino2.png'
  },
  {
    id: 2,
    titulo: 'Guía para optimizar tu setup gamer y de programación',
    resumen: 'Consejos prácticos sobre ergonomía, periféricos y organización para largas jornadas frente al PC.',
    contenido:
      'Tanto si estás programando aplicaciones Fullstack como si estás disfrutando de una partida nocturna, contar con un espacio cómodo marca la diferencia. Te recomendamos ajustar la altura del monitor a la línea de visión, elegir un mousepad amplio que permita movimientos fluidos y mantener una iluminación ambiental suave para reducir la fatiga visual.',
    fecha: '2026-12-01',
    autor: 'Pedro & Luna',
    imagen: '/assets/img/face-programador2.png'
  }
];