
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
  listarPontos,
  excluirPonto,
} from '../services/api'

import FiltroPontos from '../components/FiltroPontos'
import TabelaPontos from '../components/TabelaPontos'

function Listagem() {
  const [pontos, setPontos] = useState([])
  const [filtro, setFiltro] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [excluindo, setExcluindo] = useState(false)

  async function carregarPontos() {
    try {
      setCarregando(true)
      setErro('')

      const dados = await listarPontos()
      setPontos(dados)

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

  useEffect(() => {
    carregarPontos()
  }, [])

  async function handleExcluir(id) {
    const confirmar = window.confirm(
      'Tem certeza que deseja excluir este ponto?'
    )

    if (!confirmar) return

    try {
      setExcluindo(true)
      await excluirPonto(id)

      setPontos((atuais) =>
        atuais.filter((ponto) => ponto.id !== id)
      )

    } catch (error) {
      setErro(error.message)
    } finally {
      setExcluindo(false)
    }
  }

  const pontosFiltrados = pontos.filter((ponto) => {
    const termo = filtro.toLowerCase()

    return (
      ponto.name.toLowerCase().includes(termo) ||
      (ponto.description || '').toLowerCase().includes(termo)
    )
  })

  return (
    <main>
      <div className="page-header">
        <div>
          <h1>Pontos Geográficos</h1>
          <p>Gerencie os pontos cadastrados no sistema.</p>
        </div>

        <Link to="/pontos/novo" className="botao-novo">
          + Novo Ponto
        </Link>
      </div>

      <FiltroPontos
        filtro={filtro}
        setFiltro={setFiltro}
      />

      {carregando && (
        <p>Carregando pontos...</p>
      )}

      {erro && (
        <p className="mensagem-erro">{erro}</p>
      )}

      {!carregando && !erro && (
        <>
          <TabelaPontos
            pontos={pontosFiltrados}
            onExcluir={handleExcluir}
          />

          <p className="contador">
            {pontosFiltrados.length} ponto(s) encontrado(s).
          </p>
        </>
      )}

      {excluindo && (
        <p>Excluindo ponto...</p>
      )}
    </main>
  )
}

export default Listagem