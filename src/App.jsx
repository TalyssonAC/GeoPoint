import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'

import Navbar from './components/Navbar'

import Listagem from './pages/Listagem'
import Cadastro from './pages/Cadastro'
import Detalhe from './pages/Detalhe'
import Edicao from './pages/Edicao'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Navigate to="/pontos" replace />}
        />

        <Route
          path="/pontos"
          element={<Listagem />}
        />

        <Route
          path="/pontos/novo"
          element={<Cadastro />}
        />

        <Route
          path="/pontos/:id"
          element={<Detalhe />}
        />

        <Route
          path="/pontos/:id/editar"
          element={<Edicao />}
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