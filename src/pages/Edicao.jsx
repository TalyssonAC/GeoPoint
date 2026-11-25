import { useParams } from 'react-router-dom'

function Edicao() {
  const { id } = useParams()

  return (
    <main>
      <h1>Editar Ponto</h1>
      <p>Editando ponto com ID: {id}</p>
    </main>
  )
}

export default Edicao