const API_URL = 'http://localhost:3000/dicas';

// Função para criar o HTML de uma dica
function criarCard(dica) {
  return `
    <div class="col-md-4">
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <h5 class="card-title">${dica.titulo}</h5>
          <p class="card-text">${dica.descricao}</p>
        </div>
      </div>
    </div>
  `;
}

// Renderiza dicas por categoria
async function renderizarDicas() {
  try {
    const resposta = await fetch(API_URL);
    const dicas = await resposta.json();

    const golpes = document.getElementById("dicas-golpes");
    const seguranca = document.getElementById("dicas-seguranca");
    const privacidade = document.getElementById("dicas-privacidade");

    // Limpa os conteúdos anteriores
    golpes.innerHTML = '';
    seguranca.innerHTML = '';
    privacidade.innerHTML = '';

    dicas.forEach(dica => {
      const cardHTML = criarCard(dica);
      switch (dica.categoria) {
        case "Golpes":
          golpes.innerHTML += cardHTML;
          break;
        case "Segurança":
          seguranca.innerHTML += cardHTML;
          break;
        case "Privacidade":
          privacidade.innerHTML += cardHTML;
          break;
      }
    });

  } catch (error) {
    console.error("Erro ao carregar dicas:", error);
  }
}

document.addEventListener("DOMContentLoaded", renderizarDicas);
