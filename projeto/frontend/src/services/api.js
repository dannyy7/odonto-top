
const API = "http://localhost:3001";

async function request(url, options = {}) {
  const response = await fetch(`${API}${url}`, {
    credentials: "include",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  const texto = await response.text();

  let resultado;

  try {
    resultado = texto ? JSON.parse(texto) : null;
  } catch {
    resultado = texto;
  }

  if (!response.ok) {
    console.error("ERRO DETALHADO DA API:", resultado);

    throw new Error(
      resultado?.message ||
      resultado?.error ||
      resultado?.erro ||
      `Erro ${response.status}`
    );
  }

  return resultado;
}

export const api = {
  login: (dados) =>
    fetch(`${API}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify(dados)
    }),

  listarTratamentos: (idPaciente) =>
    request(`/tratamentos/${idPaciente}`),

  criarTratamento: (dados) =>
    request("/tratamentos", {
      method: "POST",
      body: JSON.stringify(dados)
    }),

  editarTratamento: (id, dados) =>
    request(`/tratamentos/${id}`, {
      method: "PUT",
      body: JSON.stringify(dados)
    }),

  excluirTratamento: (id) =>
    request(`/tratamentos/${id}`, {
      method: "DELETE"
    })
};
