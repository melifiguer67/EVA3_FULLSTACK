import { Link } from 'react-router-dom';
import { blogService } from '../../services/storageService';

export default function Blogs() {
  const blogs = blogService.getAll();

  return (
    <div className="container my-4">
      <h2 className="fw-bold text-primary-brand text-center mb-4">NOTICIAS IMPORTANTES</h2>

      <div className="d-flex flex-column gap-4">
        {blogs.map((blog) => (
          <article key={blog.id} className="card p-4 shadow-sm product-card">
            <div className="row g-4 align-items-center">
              <div className="col-md-7">
                <small className="text-muted d-block mb-1">
                  Publicado el {blog.fecha} por {blog.autor}
                </small>
                <h3 className="fw-bold text-primary-brand mb-3">{blog.titulo}</h3>
                <p className="mb-4">{blog.resumen}</p>
                <Link to={`/blogs/${blog.id}`} className="btn btn-primary fw-semibold">
                  VER CASO
                </Link>
              </div>
              <div className="col-md-5 text-center">
                <img
                  src={blog.imagen}
                  alt={blog.titulo}
                  className="img-fluid rounded object-fit-cover"
                  style={{ maxHeight: '220px', width: '100%' }}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}