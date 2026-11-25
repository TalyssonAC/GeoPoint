import { useParams } from 'react-router-dom'

function Detalhe() {
  const { id } = useParams()

  return (
    <main>
      <h1>Detalhes do Ponto</h1>
      <p>ID do ponto: {id}</p>
    </main>
  )
}

export default Detalhe