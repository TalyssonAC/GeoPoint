
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { criarPonto } from '../services/api'
import FormPonto from '../components/FormPonto'

function Cadastro() {
  const navigate = useNavigate()

  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')

  async function handleSalvar(ponto) {
    try {
      setSalvando(true)
      setErro('')

      await criarPonto(ponto)

      navigate('/pontos')

    } catch (error) {
      if (error.message === 'Failed to fetch') {
        setErro(
          'Não foi possível conectar à GeoPoint API. Verifique se o servidor está disponível.'
        )
      } else {
        setErro(error.message)
      }
    } finally {
      setSalvando(false)
    }
  }

  return (
    <main>
      <div className="page-header">
        <div>
          <h1>Cadastrar novo ponto</h1>
          <p>
            Preencha os campos abaixo para cadastrar um ponto geográfico.
          </p>
        </div>
      </div>

      {erro && (
        <p className="mensagem-erro">{erro}</p>
      )}

      <FormPonto
        onSalvar={handleSalvar}
        salvando={salvando}
        modo="cadastro"
      />
    </main>
  )
}

export default Cadastro