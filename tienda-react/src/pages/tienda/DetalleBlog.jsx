import { Link, useParams } from 'react-router-dom';
import { blogService } from '../../services/storageService';

export default function DetalleBlog() {
  const { id } = useParams();
  const blog = blogService.getById(id);

  if (!blog) {
    return (
      <div className="container my-5">
        <div className="card p-5 text-center">
          <h4 className="text-primary-brand mb-3">Artículo no encontrado</h4>
          <div>
            <Link to="/blogs" className="btn btn-primary">
              Volver a Blogs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-4" style={{ maxWidth: '860px' }}>
      <div className="mb-3">
        <Link to="/blogs" className="btn btn-outline-primary btn-sm">
          <i className="bi bi-arrow-left me-1"></i>
          Volver a noticias
        </Link>
      </div>

      <article className="card p-4 p-md-5 shadow-sm">
        <span className="badge badge-secondary-custom align-self-start mb-2">
          Blog & Comunidad
        </span>
        <h1 className="h2 fw-bold text-primary-brand mb-2">{blog.titulo}</h1>
        <p className="small text-muted mb-4">
          Publicado el {blog.fecha} | Autor: {blog.autor}
        </p>

        <img
          src={blog.imagen}
          alt={blog.titulo}
          className="img-fluid rounded mb-4 object-fit-cover"
          style={{ maxHeight: '360px', width: '100%' }}
        />

        <p className="lead fw-semibold">{blog.resumen}</p>
        <p className="mb-0" style={{ lineHeight: '1.7' }}>
          {blog.contenido}
        </p>
      </article>
    </div>
  );
}