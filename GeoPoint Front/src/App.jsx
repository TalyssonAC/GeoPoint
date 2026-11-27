
import './App.css'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar'

import Login from './pages/Login'
import CadastroUsuario from './pages/CadastroUsuario'
import Mapa from './pages/Mapa'
import Cadastro from './pages/Cadastro'
import Listagem from './pages/Listagem'
import Detalhe from './pages/Detalhe'
import Edicao from './pages/Edicao'

function App() {
  const location = useLocation()

  const autenticado =
    localStorage.getItem('geopoint autenticado') === 'true'

  const rotasPublicas = ['/login', '/cadastro']

  const rotaPublica = rotasPublicas.includes(location.pathname)

  if (!autenticado && !rotaPublica) {
    return <Navigate to="/login" replace />
  }

  if (autenticado && rotaPublica) {
    return <Navigate to="/pontos" replace />
  }

  return (
    <>
      {autenticado && <Navbar />}

      <Routes>
        <Route
          path="/"
          element={<Navigate to={autenticado ? '/pontos' : '/login'} replace />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/cadastro"
          element={<CadastroUsuario />}
        />

        <Route
          path="/pontos"
          element={<Mapa />}
        />

        <Route
          path="/pontos/novo"
          element={<Cadastro />}
        />

        <Route
          path="/pontos/lista"
          element={<Listagem />}
        />

        <Route
          path="/pontos/:id/editar"
          element={<Edicao />}
        />

        <Route
          path="/pontos/:id"
          element={<Detalhe />}
        />

        <Route
          path="*"
          element={<h1>Página não encontrada</h1>}
        />
      </Routes>
    </>
  )
}

export default App
