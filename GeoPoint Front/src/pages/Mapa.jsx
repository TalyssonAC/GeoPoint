
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import { listarPontos } from '../services/api'

// Posição inicial do mapa: região central do Brasil.
const CENTRO_INICIAL = [-14.235, -51.9253]

// Ícone personalizado para os pontos cadastrados.
const iconePonto = L.divIcon({
  className: 'icone-geopoint',
  html: '<div class="marcador-geopoint"></div>',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
})

// Ajusta o enquadramento do mapa conforme os pontos cadastrados.
function AjustarMapa({ pontos }) {
  const mapa = useMap()

  useEffect(() => {
    if (pontos.length === 0) return

    const coordenadas = pontos.map((ponto) => [
      Number(ponto.latitude),
      Number(ponto.longitude),
    ])

    if (coordenadas.length === 1) {
      mapa.setView(coordenadas[0], 15)
      return
    }

    const limites = L.latLngBounds(coordenadas)
    mapa.fitBounds(limites, { padding: [50, 50], maxZoom: 15 })
  }, [mapa, pontos])

  return null
}

function Mapa() {
  const [pontos, setPontos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarPontos() {
      try {
        setCarregando(true)
        setErro('')

        const dados = await listarPontos()

        const pontosValidos = Array.isArray(dados)
          ? dados.filter((ponto) =>
              ponto.latitude !== null &&
              ponto.latitude !== undefined &&
              ponto.longitude !== null &&
              ponto.longitude !== undefined &&
              Number.isFinite(Number(ponto.latitude)) &&
              Number.isFinite(Number(ponto.longitude))
            )
          : []

        setPontos(pontosValidos)
      } catch (erro) {
        setErro(erro.message || 'Não foi possível carregar os pontos.')
      } finally {
        setCarregando(false)
      }
    }

    carregarPontos()
  }, [])

  return (
    <main className="tela-mapa">
      <MapContainer
        center={CENTRO_INICIAL}
        zoom={4}
        scrollWheelZoom={true}
        className="mapa-leaflet"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {pontos.map((ponto) => (
          <Marker
            key={ponto.id}
            position={[
              Number(ponto.latitude),
              Number(ponto.longitude),
            ]}
            icon={iconePonto}
          >
            <Popup>
              <strong>{ponto.name}</strong>

              {ponto.description && (
                <p>{ponto.description}</p>
              )}

              <Link to={`/pontos/${ponto.id}`}>
                Ver detalhes
              </Link>
            </Popup>
          </Marker>
        ))}

        <AjustarMapa pontos={pontos} />
      </MapContainer>

      {carregando && (
        <div className="mapa-mensagem">
          Carregando pontos...
        </div>
      )}

      {erro && (
        <div className="mapa-erro" role="alert">
          {erro}
        </div>
      )}

      <Link
        to="/pontos/novo"
        className="botao-adicionar-ponto"
        aria-label="Cadastrar novo ponto"
        title="Cadastrar novo ponto"
      >
        +
      </Link>
    </main>
  )
}

export default Mapa
