import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <header>
      <div className="d-flex flex-column flex-md-row align-items-center justify-content-between p-3 border-bottom bg-secondary text-white shadow">
        <h4 className="mb-0">
          <a href="/" className="text-decoration-none text-white fw-bold">BOOKS</a>
        </h4>

        <nav className="btn-group mt-3 mt-md-0">
          <Link to="/" className="btn btn-outline-light rounded-pill px-4 me-2">Accueil</Link>
          <Link to="/search" className="btn btn-light text-secondary rounded-pill px-4">Rechercher </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
