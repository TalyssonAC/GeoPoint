
const API_BASE_URL = 'http://localhost:8080';
const POINTS_URL = `${API_BASE_URL}/api/points`;

// Verifica se a resposta da API foi bem-sucedida
async function tratarResposta(response, mensagemErro) {
  if (!response.ok) {
    const detalhe = await response.text();

    throw new Error(
      detalhe || `${mensagemErro} Status: ${response.status}`
    );
  }

  // O DELETE retorna 204 e não possui conteúdo
  if (response.status === 204) {
    return null;
  }

  const texto = await response.text();

  return texto ? JSON.parse(texto) : null;
}

// GET - Listar todos os pontos
export async function listarPontos() {
  const response = await fetch(POINTS_URL);

  return tratarResposta(
    response,
    'Erro ao listar os pontos.'
  );
}

// GET - Buscar um ponto pelo ID
export async function buscarPonto(id) {
  const response = await fetch(`${POINTS_URL}/${id}`);

  return tratarResposta(
    response,
    'Erro ao buscar o ponto.'
  );
}

// POST - Cadastrar um novo ponto
export async function criarPonto(ponto) {
  const response = await fetch(POINTS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(ponto),
  });

  return tratarResposta(
    response,
    'Erro ao cadastrar o ponto.'
  );
}

// PUT - Atualizar um ponto existente
export async function atualizarPonto(id, ponto) {
  const response = await fetch(`${POINTS_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(ponto),
  });

  return tratarResposta(
    response,
    'Erro ao atualizar o ponto.'
  );
}

// DELETE - Excluir um ponto
export async function excluirPonto(id) {
  const response = await fetch(`${POINTS_URL}/${id}`, {
    method: 'DELETE',
  });

  return tratarResposta(
    response,
    'Erro ao excluir o ponto.'
  );
}
