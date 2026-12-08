export default function Nosotros() {
  const equipo = [
    {
      nombre: 'Pedro Dev',
      rol: 'Arquitecto Frontend & React',
      imagen: '/assets/img/pedro.png',
      bio: 'Encargado de la estructura de componentes reutilizables y experiencia de usuario.'
    },
    {
      nombre: 'Luna Code',
      rol: 'Desarrolladora Fullstack & QA',
      imagen: '/assets/img/Luna.png',
      bio: 'Especialista en lógica de negocio, persistencia de datos y pruebas unitarias con Jasmine.'
    },
    {
      nombre: 'Alex Gamer',
      rol: 'Diseño UI & Integración',
      imagen: '/assets/img/programador1.png',
      bio: 'Responsable de la identidad visual triádica y responsividad con Bootstrap 5.'
    }
  ];

  return (
    <div className="container my-4">
      <div className="card p-4 p-md-5 mb-5 shadow-sm">
        <div className="row align-items-center g-4">
          <div className="col-md-7">
            <span className="badge badge-secondary-custom mb-2">Sobre Nuestra Empresa</span>
            <h2 className="fw-bold text-primary-brand mb-3">
              Pasión por los videojuegos y el desarrollo web
            </h2>
            <p>
              <strong>LevelUp Store</strong> nació como una iniciativa de estudiantes de Ingeniería en
              Informática de Duoc UC con el objetivo de acercar títulos independientes, clásicos y
              accesorios de alto rendimiento a toda la comunidad gamer.
            </p>
            <p className="mb-0">
              Nuestra plataforma combina una arquitectura moderna basada en componentes React con
              estándares de calidad, accesibilidad y validación segura de datos.
            </p>
          </div>
          <div className="col-md-5 text-center">
            <img
              src="/assets/img/face-programador2.png"
              alt="Equipo LevelUp Store"
              className="img-fluid rounded shadow-sm object-fit-cover"
              style={{ maxHeight: '260px' }}
            />
          </div>
        </div>
      </div>

      <h3 className="fw-bold text-primary-brand text-center mb-4">Nuestro Equipo</h3>
      <div className="row g-4">
        {equipo.map((miembro, idx) => (
          <div key={idx} className="col-md-4">
            <div className="card h-100 text-center p-4 product-card">
              <img
                src={miembro.imagen}
                alt={miembro.nombre}
                width="110"
                height="110"
                className="rounded-circle mx-auto mb-3 object-fit-cover border border-2 border-primary"
              />
              <h5 className="fw-bold text-primary-brand mb-1">{miembro.nombre}</h5>
              <span className="badge bg-light text-dark border mx-auto mb-3">
                {miembro.rol}
              </span>
              <p className="small text-muted mb-0">{miembro.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}