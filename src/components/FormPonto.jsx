
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function FormPonto({ pontoInicial, onSalvar, salvando, modo }) {
  const [form, setForm] = useState({
    name: '',
    description: '',
    latitude: '',
    longitude: '',
  })

  const [erro, setErro] = useState('')

  useEffect(() => {
    if (pontoInicial) {
      setForm({
        name: pontoInicial.name ?? '',
        description: pontoInicial.description ?? '',
        latitude: String(pontoInicial.latitude ?? ''),
        longitude: String(pontoInicial.longitude ?? ''),
      })
    }
  }, [pontoInicial])

  function handleChange(event) {
    const { name, value } = event.target

    setForm((atual) => ({
      ...atual,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErro('')

    const nome = String(form.name).trim()
    const descricao = String(form.description).trim()
    const latitudeTexto = String(form.latitude).trim()
    const longitudeTexto = String(form.longitude).trim()

    if (!nome) {
      setErro('O nome do ponto é obrigatório.')
      return
    }

    if (nome.length > 100) {
      setErro('O nome deve ter no máximo 100 caracteres.')
      return
    }

    if (descricao.length > 255) {
      setErro('A descrição deve ter no máximo 255 caracteres.')
      return
    }

    if (latitudeTexto === '' || longitudeTexto === '') {
      setErro('Latitude e longitude são obrigatórias.')
      return
    }

    const latitude = Number(latitudeTexto)
    const longitude = Number(longitudeTexto)

    if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
      setErro('A latitude deve estar entre -90 e 90.')
      return
    }

    if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
      setErro('A longitude deve estar entre -180 e 180.')
      return
    }

    await onSalvar({
      name: nome,
      description: descricao,
      latitude,
      longitude,
    })
  }

  return (
    <form className="form-ponto" onSubmit={handleSubmit}>
      <div className="campo-formulario">
        <label htmlFor="name">Nome do ponto *</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          maxLength={100}
          required
          placeholder="Digite o nome do ponto"
        />
      </div>

      <div className="campo-formulario">
        <label htmlFor="description">Descrição</label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          maxLength={255}
          placeholder="Descreva o ponto geográfico"
          rows={4}
        />
      </div>

      <div className="campo-formulario">
        <label htmlFor="latitude">Latitude *</label>
        <input
          id="latitude"
          name="latitude"
          type="number"
          step="any"
          min="-90"
          max="90"
          value={form.latitude}
          onChange={handleChange}
          required
          placeholder="Ex.: -28.2825"
        />
      </div>

      <div className="campo-formulario">
        <label htmlFor="longitude">Longitude *</label>
        <input
          id="longitude"
          name="longitude"
          type="number"
          step="any"
          min="-180"
          max="180"
          value={form.longitude}
          onChange={handleChange}
          required
          placeholder="Ex.: -52.7869"
        />
      </div>

      {erro && (
        <p className="mensagem-erro">{erro}</p>
      )}

      <div className="acoes-formulario">
        <button type="submit" disabled={salvando}>
          {salvando
            ? 'Salvando...'
            : modo === 'edicao'
              ? 'Atualizar ponto'
              : 'Cadastrar ponto'}
        </button>

        <Link to="/pontos">
          Cancelar
        </Link>
      </div>
    </form>
  )
}

export default FormPonto
