import { Link } from 'react-router-dom'

function TabelaPontos({ pontos, onExcluir }) {
  if (pontos.length === 0) {
    return <p className="mensagem-vazia">Nenhum ponto encontrado.</p>
  }

  return (
    <div className="tabela-container">
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Descrição</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {pontos.map((ponto) => (
            <tr key={ponto.id}>
              <td>
                <Link to={`/pontos/${ponto.id}`}>
                  {ponto.name}
                </Link>
              </td>

              <td>{ponto.description || '-'}</td>
              <td>{ponto.latitude}</td>
              <td>{ponto.longitude}</td>

              <td className="acoes">
                <Link to={`/pontos/${ponto.id}`}>
                  Ver
                </Link>

                <Link to={`/pontos/${ponto.id}/editar`}>
                  Editar
                </Link>

                <button
                  type="button"
                  onClick={() => onExcluir(ponto.id)}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TabelaPontos