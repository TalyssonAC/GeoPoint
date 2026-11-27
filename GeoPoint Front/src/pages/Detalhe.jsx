import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import {
  buscarPonto,
  excluirPonto,
} from '../services/api'

function Detalhe() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [ponto, setPonto] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [excluindo, setExcluindo] = useState(false)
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

  async function handleExcluir() {
    const confirmar = window.confirm(
      'Tem certeza que deseja excluir este ponto?'
    )

    if (!confirmar) return

    try {
      setExcluindo(true)
      setErro('')

      await excluirPonto(id)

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
      setExcluindo(false)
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
        <h1>Detalhes do ponto</h1>
        <p className="mensagem-erro">{erro}</p>

        <Link to="/pontos">
          Voltar para a listagem
        </Link>
      </main>
    )
  }

  if (!ponto) {
    return (
      <main>
        <h1>Ponto não encontrado</h1>
        <Link to="/pontos">
          Voltar para a listagem
        </Link>
      </main>
    )
  }

  return (
    <main>
      <div className="page-header">
        <div>
          <h1>Detalhes do ponto</h1>
          <p>Visualize as informações do ponto geográfico.</p>
        </div>
      </div>

      {erro && (
        <p className="mensagem-erro">{erro}</p>
      )}

      <section className="detalhe-container">
        <div className="detalhe-item">
          <strong>Nome:</strong>
          <span>{ponto.name}</span>
        </div>

        <div className="detalhe-item">
          <strong>Descrição:</strong>
          <span>{ponto.description || 'Sem descrição'}</span>
        </div>

        <div className="detalhe-item">
          <strong>Latitude:</strong>
          <span>{ponto.latitude}</span>
        </div>

        <div className="detalhe-item">
          <strong>Longitude:</strong>
          <span>{ponto.longitude}</span>
        </div>

        <div className="detalhe-item">
          <strong>ID:</strong>
          <span>{ponto.id}</span>
        </div>
      </section>

      <div className="acoes-detalhe">
        <Link
          to={`/pontos/${id}/editar`}
          className="botao-editar"
        >
          Editar ponto
        </Link>

        <button
          type="button"
          onClick={handleExcluir}
          disabled={excluindo}
          className="botao-excluir"
        >
          {excluindo ? 'Excluindo...' : 'Excluir ponto'}
        </button>

        <Link to="/pontos" className="botao-voltar">
          Voltar
        </Link>
      </div>
    </main>
  )
}

export default Detalhe