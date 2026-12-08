import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider, useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import Login from '../pages/tienda/Login';
import Contacto from '../pages/tienda/Contacto';

function Wrapper({ children }) {
  return (
    <AuthProvider>
      <CartProvider>
        <MemoryRouter>{children}</MemoryRouter>
      </CartProvider>
    </AuthProvider>
  );
}

function ContadorCarritoHelper() {
  const { cantidadTotal } = useCart();
  return <span data-testid="total-items-carrito">{cantidadTotal}</span>;
}

describe('Pruebas Unitarias de Componentes React (Renderizado, Props, Estado y Eventos)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('1. Renderizado correcto y Props: ProductCard muestra nombre, categoría y precio recibidos por props', () => {
    const productoMock = {
      id: 1001,
      codigo: 'PRD001',
      nombre: 'Dino Quest Test',
      precio: 29990,
      stock: 8,
      enOferta: true,
      imagen: '/assets/img/dino2.png'
    };

    render(
      <Wrapper>
        <ProductCard producto={productoMock} nombreCategoria="Acción y Aventura" />
      </Wrapper>
    );

    expect(screen.getByText('Dino Quest Test')).toBeTruthy();
    expect(screen.getByText('Acción y Aventura')).toBeTruthy();
    expect(screen.getByText('$29.990')).toBeTruthy();
    expect(screen.getByText('Oferta')).toBeTruthy();
  });

  it('2. Renderizado condicional: ProductCard muestra FREE cuando precio es 0 y deshabilita botón si stock es 0', () => {
    const productoGratisAgotado = {
      id: 1004,
      codigo: 'PRD004',
      nombre: 'Demo Gratuita Agotada',
      precio: 0,
      stock: 0,
      enOferta: false
    };

    render(
      <Wrapper>
        <ProductCard producto={productoGratisAgotado} />
      </Wrapper>
    );

    expect(screen.getByText('FREE')).toBeTruthy();
    expect(screen.getByText('Sin stock')).toBeTruthy();
    const botonAnadir = screen.getByRole('button', { name: /Añadir/i });
    expect(botonAnadir.disabled).toBeTrue();
  });

  it('3. Simulación de eventos: hacer clic en Añadir incrementa la cantidad en CartContext', () => {
    const productoMock = {
      id: 1002,
      codigo: 'PRD002',
      nombre: 'Crónicas de Luna',
      precio: 24990,
      stock: 5
    };

    render(
      <Wrapper>
        <ContadorCarritoHelper />
        <ProductCard producto={productoMock} />
      </Wrapper>
    );

    expect(screen.getByTestId('total-items-carrito').textContent).toBe('0');

    const botonAnadir = screen.getByRole('button', { name: /Añadir/i });
    fireEvent.click(botonAnadir);

    expect(screen.getByTestId('total-items-carrito').textContent).toBe('1');
  });

  it('4. Estado y Renderizado condicional de errores: Login actualiza inputs y muestra error con dominio inválido', () => {
    render(
      <Wrapper>
        <Login />
      </Wrapper>
    );

    const inputCorreo = screen.getByLabelText(/CORREO/i);
    const inputPass = screen.getByLabelText(/CONTRASEÑA/i);
    const botonSubmit = screen.getByRole('button', { name: /Iniciar sesión/i });

    fireEvent.change(inputCorreo, { target: { value: 'usuario@yahoo.com' } });
    fireEvent.change(inputPass, { target: { value: '123456' } });

    expect(inputCorreo.value).toBe('usuario@yahoo.com');
    expect(inputPass.value).toBe('123456');

    fireEvent.click(botonSubmit);

    expect(
      screen.getByText(/Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com/i)
    ).toBeTruthy();
  });

  it('5. Estado y Evento submit: Contacto envía mensaje válido y limpia el formulario', () => {
    render(
      <Wrapper>
        <Contacto />
      </Wrapper>
    );

    const inputNombre = screen.getByLabelText(/NOMBRE COMPLETO/i);
    const inputCorreo = screen.getByLabelText(/CORREO/i);
    const inputComentario = screen.getByLabelText(/CONTENIDO/i);
    const botonEnviar = screen.getByRole('button', { name: /ENVIAR MENSAJE/i });

    fireEvent.change(inputNombre, { target: { value: 'Estudiante Duoc' } });
    fireEvent.change(inputCorreo, { target: { value: 'estudiante@duoc.cl' } });
    fireEvent.change(inputComentario, { target: { value: 'Excelente catálogo de videojuegos.' } });

    fireEvent.click(botonEnviar);

    expect(screen.getByText(/Mensaje enviado correctamente/i)).toBeTruthy();
    expect(inputNombre.value).toBe('');
  });
});