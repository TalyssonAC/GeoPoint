
const API_URL = 'http://localhost:8080';

// Função central para todas as requisições à API
async function requisicao(caminho, opcoes = {}) {
  const { headers, ...configuracoes } = opcoes;

  const resposta = await fetch(`${API_URL}${caminho}`, {
    ...configuracoes,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  });

  // Verifica se ocorreu algum erro HTTP
  if (!resposta.ok) {
    const texto = await resposta.text().catch(() => '');

    let corpo = null;

    try {
      corpo = texto ? JSON.parse(texto) : null;
    } catch {
      corpo = null;
    }

    const mensagem =
      corpo?.erro ||
      (Array.isArray(corpo?.erros) ? corpo.erros.join(', ') : '') ||
      corpo?.message ||
      texto ||
      `Erro ${resposta.status}`;

    throw new Error(mensagem);
  }

  // DELETE retorna 204, sem conteúdo
  if (resposta.status === 204) {
    return null;
  }

  const texto = await resposta.text();

  return texto ? JSON.parse(texto) : null;
}

// GET - Listar todos os pontos
export const listarPontos = () =>
  requisicao('/api/points');

// GET - Buscar um ponto pelo ID
export const buscarPonto = (id) =>
  requisicao(`/api/points/${encodeURIComponent(id)}`);

// POST - Cadastrar um ponto
export const criarPonto = (ponto) =>
  requisicao('/api/points', {
    method: 'POST',
    body: JSON.stringify(ponto),
  });

// PUT - Atualizar um ponto
export const atualizarPonto = (id, ponto) =>
  requisicao(`/api/points/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(ponto),
  });

// DELETE - Excluir um ponto
export const excluirPonto = (id) =>
  requisicao(`/api/points/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
