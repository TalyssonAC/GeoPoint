function FiltroPontos({ filtro, setFiltro }) {
  return (
    <div className="filtro-container">
      <input
        type="text"
        placeholder="Pesquisar pontos..."
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
      />
    </div>
  )
}

export default FiltroPontos