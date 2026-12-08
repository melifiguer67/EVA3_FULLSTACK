import {
  SEED_CATEGORIAS,
  SEED_PRODUCTOS,
  SEED_USUARIOS,
  SEED_ORDENES,
  SEED_BLOGS
} from '../data/seedData';

const KEYS = {
  PRODUCTOS: 'tienda_productos',
  CATEGORIAS: 'tienda_categorias',
  USUARIOS: 'tienda_usuarios',
  ORDENES: 'tienda_ordenes',
  BLOGS: 'tienda_blogs',
  CONTACTOS: 'tienda_contactos'
};

export function initDatabase() {
  if (!localStorage.getItem(KEYS.CATEGORIAS)) {
    localStorage.setItem(KEYS.CATEGORIAS, JSON.stringify(SEED_CATEGORIAS));
  }
  if (!localStorage.getItem(KEYS.PRODUCTOS)) {
    localStorage.setItem(KEYS.PRODUCTOS, JSON.stringify(SEED_PRODUCTOS));
  }
  if (!localStorage.getItem(KEYS.USUARIOS)) {
    localStorage.setItem(KEYS.USUARIOS, JSON.stringify(SEED_USUARIOS));
  }
  if (!localStorage.getItem(KEYS.ORDENES)) {
    localStorage.setItem(KEYS.ORDENES, JSON.stringify(SEED_ORDENES));
  }
  if (!localStorage.getItem(KEYS.BLOGS)) {
    localStorage.setItem(KEYS.BLOGS, JSON.stringify(SEED_BLOGS));
  }
  if (!localStorage.getItem(KEYS.CONTACTOS)) {
    localStorage.setItem(KEYS.CONTACTOS, JSON.stringify([]));
  }
}

function readCollection(key) {
  initDatabase();
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeCollection(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function createCrudFor(key, idPrefixStart = 1000) {
  return {
    getAll() {
      return readCollection(key);
    },
    getById(id) {
      const numericId = Number(id);
      return readCollection(key).find((item) => item.id === numericId) || null;
    },
    create(itemData) {
      const items = readCollection(key);
      const maxId = items.reduce((max, item) => (item.id > max ? item.id : max), idPrefixStart);
      const newItem = {
        ...itemData,
        id: maxId + 1
      };
      items.push(newItem);
      writeCollection(key, items);
      return newItem;
    },
    update(id, updatedFields) {
      const numericId = Number(id);
      const items = readCollection(key);
      const index = items.findIndex((item) => item.id === numericId);
      if (index === -1) return null;
      items[index] = { ...items[index], ...updatedFields, id: numericId };
      writeCollection(key, items);
      return items[index];
    },
    remove(id) {
      const numericId = Number(id);
      const items = readCollection(key);
      const filtered = items.filter((item) => item.id !== numericId);
      writeCollection(key, filtered);
      return filtered.length !== items.length;
    }
  };
}

export const productoService = {
  ...createCrudFor(KEYS.PRODUCTOS, 1000),
  getCriticos() {
    return readCollection(KEYS.PRODUCTOS).filter(
      (p) => Number(p.stock) <= Number(p.stockCritico ?? 0)
    );
  },
  getOfertas() {
    return readCollection(KEYS.PRODUCTOS).filter((p) => Boolean(p.enOferta));
  },
  getByCategoria(categoriaId) {
    const catId = Number(categoriaId);
    return readCollection(KEYS.PRODUCTOS).filter((p) => Number(p.categoriaId) === catId);
  }
};

export const categoriaService = createCrudFor(KEYS.CATEGORIAS, 2000);

export const usuarioService = {
  ...createCrudFor(KEYS.USUARIOS, 3300),
  findByCorreo(correo) {
    const normalized = String(correo || '').trim().toLowerCase();
    return (
      readCollection(KEYS.USUARIOS).find(
        (u) => u.correo.trim().toLowerCase() === normalized
      ) || null
    );
  }
};

export const ordenService = {
  ...createCrudFor(KEYS.ORDENES, 10000),
  getByUsuario(usuarioId) {
    const uId = Number(usuarioId);
    return readCollection(KEYS.ORDENES).filter((o) => Number(o.usuarioId) === uId);
  },
  registrarCompra({ usuarioId = null, cliente, items, total }) {
    const productos = readCollection(KEYS.PRODUCTOS);
    for (const item of items) {
      const prod = productos.find((p) => p.id === Number(item.productoId));
      if (!prod || prod.stock < item.cantidad) {
        return {
          ok: false,
          error: `Stock insuficiente para "${item.nombre}".`
        };
      }
    }

    const productosActualizados = productos.map((prod) => {
      const itemComprado = items.find((i) => Number(i.productoId) === prod.id);
      if (!itemComprado) return prod;
      return {
        ...prod,
        stock: Math.max(0, prod.stock - itemComprado.cantidad)
      };
    });
    writeCollection(KEYS.PRODUCTOS, productosActualizados);

    // Crear orden
    const ordenes = readCollection(KEYS.ORDENES);
    const maxId = ordenes.reduce((max, o) => (o.id > max ? o.id : max), 10000);
    const nextId = maxId + 1;
    const nuevaOrden = {
      id: nextId,
      codigo: `ORDER${nextId}`,
      fecha: new Date().toISOString().split('T')[0],
      estado: 'Completada',
      usuarioId,
      cliente,
      items,
      total
    };
    ordenes.push(nuevaOrden);
    writeCollection(KEYS.ORDENES, ordenes);

    return { ok: true, orden: nuevaOrden };
  }
};

export const blogService = createCrudFor(KEYS.BLOGS, 0);
export const contactoService = createCrudFor(KEYS.CONTACTOS, 500);