
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function CadastroUsuario() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [repetirSenha, setRepetirSenha] = useState('')
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    setErro('')
    setSucesso('')

    if (senha !== repetirSenha) {
      setErro('As senhas não são iguais.')
      return
    }

    if (email.trim().toLowerCase() === 'batata@gmail.com' && senha === '1234') {
      setErro('Essas são as credenciais demonstrativas. Utilize-as na tela de login.')
      return
    }

    setSucesso('Cadastro demonstrativo realizado! Você será redirecionado para o login.')

    setTimeout(() => {
      navigate('/login')
    }, 1500)
  }

  return (
    <main className="tela-autenticacao">
      <section className="autenticacao-container">

        <div className="autenticacao-logo">
          <div className="logo-simbolo">G</div>
          <h1>GeoPoint</h1>
        </div>

        <div className="autenticacao-conteudo">
          <h2>Crie sua conta</h2>
          <p>Preencha os dados para continuar.</p>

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
                autoComplete="new-password"
                required
              />
            </div>

            <div className="campo-autenticacao">
              <label htmlFor="repetirSenha">Repetir senha:</label>
              <input
                id="repetirSenha"
                type="password"
                placeholder="Digite novamente sua senha"
                value={repetirSenha}
                onChange={(event) => setRepetirSenha(event.target.value)}
                autoComplete="new-password"
                required
              />
            </div>

            {erro && (
              <div className="erro-autenticacao" role="alert">
                {erro}
              </div>
            )}

            {sucesso && (
              <div className="sucesso-autenticacao" role="status">
                {sucesso}
              </div>
            )}

            <button type="submit" className="botao-autenticacao">
              Cadastrar
            </button>

          </form>

          <div className="link-autenticacao">
            Já possui conta?{' '}
            <Link to="/login">Faça Login</Link>
          </div>
        </div>

      </section>
    </main>
  )
}

export default CadastroUsuario
