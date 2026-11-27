
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setErro('')

    if (
      email.trim().toLowerCase() === 'batata@gmail.com' &&
      senha === '1234'
    ) {
      localStorage.setItem('geopoint autenticado', 'true')
      navigate('/pontos')
      return
    }

    setErro('E-mail ou senha incorretos.')
  }

  return (
    <main className="tela-autenticacao">
      <section className="autenticacao-container">

        <div className="autenticacao-logo">
          <div className="logo-simbolo">G</div>
          <h1>GeoPoint</h1>
        </div>

        <div className="autenticacao-conteudo">
          <h2>Bem-vindo de volta</h2>
          <p>Entre na sua conta para continuar.</p>

          <form onSubmit={handleSubmit} className="form-autenticacao">

            <div className="campo-autenticacao">
              <label htmlFor="email">E-mail:</label>
              <input
                id="email"
                type="email"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="campo-autenticacao">
              <label htmlFor="senha">Senha:</label>
              <input
                id="senha"
                type="password"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {erro && (
              <div className="erro-autenticacao" role="alert">
                {erro}
              </div>
            )}

            <button type="submit" className="botao-autenticacao">
              Acessar
            </button>

          </form>

          <div className="link-autenticacao">
            Não possui uma conta?{' '}
            <Link to="/cadastro">Faça seu cadastro</Link>
          </div>
        </div>

      </section>
    </main>
  )
}

export default Login
