
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import {
  buscarPonto,
  atualizarPonto,
} from '../services/api'

import FormPonto from '../components/FormPonto'

function Edicao() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [ponto, setPonto] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarPonto() {
      try {
        setCarregando(true)
        setErro('')

        const dados = await buscarPonto(id)
        setPonto(dados)

      } catch (error) {
        if (error.message === 'Failed to fetch') {
          setErro(
            'Não foi possível conectar à GeoPoint API. Verifique se o servidor está disponível.'
          )
        } else {
          setErro(error.message)
        }
      } finally {
        setCarregando(false)
      }
    }

    carregarPonto()
  }, [id])

  async function handleSalvar(dadosAtualizados) {
    try {
      setSalvando(true)
      setErro('')

      await atualizarPonto(id, dadosAtualizados)

      navigate('/pontos')

    } catch (error) {
      setErro(error.message)
    } finally {
      setSalvando(false)
    }
  }

  if (carregando) {
    return (
      <main>
        <p>Carregando dados do ponto...</p>
      </main>
    )
  }

  if (erro && !ponto) {
    return (
      <main>
        <h1>Editar ponto</h1>
        <p className="mensagem-erro">{erro}</p>
      </main>
    )
  }

  return (
    <main>
      <div className="page-header">
        <div>
          <h1>Editar ponto</h1>
          <p>Altere as informações do ponto geográfico.</p>
        </div>
      </div>

      {erro && (
        <p className="mensagem-erro">{erro}</p>
      )}

      <FormPonto
        pontoInicial={ponto}
        onSalvar={handleSalvar}
        salvando={salvando}
        modo="edicao"
      />
    </main>
  )
}

export default Edicao