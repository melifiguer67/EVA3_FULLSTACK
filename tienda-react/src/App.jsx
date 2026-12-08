import luna from './assets/img/Luna.png'

function App() {
  return (
    <div className="container py-5 text-center">
      <h1 className="mb-3">Tienda de videojuegos</h1>
      <img src={luna} alt="Prueba de imagen local" className="avatar mb-3" />
      <p className="precio-nuevo fw-bolder">$5.999</p>
      <button className="btn btn-success">
        <i className="bi bi-cart4"></i> bootstrap donete
      </button>
    </div>
  )
}

export default App