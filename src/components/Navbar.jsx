
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        GeoPontos
      </div>

      <div className="navbar-links">
        <NavLink
          to="/pontos"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
          end
        >
          Pontos
        </NavLink>

        <NavLink
          to="/pontos/novo"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          Novo Ponto
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar