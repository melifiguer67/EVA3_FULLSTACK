import {
  validarRunChileno,
  validarCorreoPermitido,
  validarProductoForm
} from '../utils/validators';
import { productoService, initDatabase } from '../services/storageService';

describe('Pruebas de Lógica de Negocio: Validadores y Servicio CRUD', () => {
  beforeEach(() => {
    localStorage.clear();
    initDatabase();
  });

  it('debe validar correctamente un RUN chileno válido sin puntos ni guion', () => {
    expect(validarRunChileno('19011022K')).toBe('');
    expect(validarRunChileno('111111111')).toBe('');
  });

  it('debe rechazar un RUN con puntos, guion o dígito verificador incorrecto', () => {
    expect(validarRunChileno('19.011.022-K')).not.toBe('');
    expect(validarRunChileno('190110225')).not.toBe('');
  });

  it('debe aceptar solo correos @duoc.cl, @profesor.duoc.cl y @gmail.com', () => {
    expect(validarCorreoPermitido('alumno@duoc.cl')).toBe('');
    expect(validarCorreoPermitido('docente@profesor.duoc.cl')).toBe('');
    expect(validarCorreoPermitido('cliente@gmail.com')).toBe('');
    expect(validarCorreoPermitido('usuario@hotmail.com')).not.toBe('');
  });

  it('debe validar las reglas de negocio al crear un producto', () => {
    const errores = validarProductoForm({
      codigo: 'AB',
      nombre: '',
      precio: -100,
      stock: 2.5,
      categoriaId: ''
    });
    expect(errores.codigo).toBeDefined();
    expect(errores.nombre).toBeDefined();
    expect(errores.precio).toBeDefined();
    expect(errores.stock).toBeDefined();
    expect(errores.categoriaId).toBeDefined();
  });

  it('debe ejecutar operaciones CRUD completas en productoService con localStorage', () => {
    // CREATE
    const creado = productoService.create({
      codigo: 'TEST999',
      nombre: 'Juego de Prueba Jasmine',
      precio: 15000,
      stock: 10,
      stockCritico: 2,
      categoriaId: 2001
    });
    expect(creado.id).toBeDefined();

    // READ
    const leido = productoService.getById(creado.id);
    expect(leido.nombre).toBe('Juego de Prueba Jasmine');

    // UPDATE
    const actualizado = productoService.update(creado.id, { precio: 9990 });
    expect(actualizado.precio).toBe(9990);

    // DELETE
    const eliminado = productoService.remove(creado.id);
    expect(eliminado).toBeTrue();
    expect(productoService.getById(creado.id)).toBeNull();
  });
});