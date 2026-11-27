
import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  function sair() {
    localStorage.removeItem('geopoint autenticado')
    navigate('/login')
  }

  return (
    <header className="navbar">
      <div className="navbar-logo">
        GeoPoint
      </div>

      <button
        type="button"
        className="navbar-sair"
        onClick={sair}
        aria-label="Sair"
      >
        ×
      </button>
    </header>
  )
}

export default Navbar
