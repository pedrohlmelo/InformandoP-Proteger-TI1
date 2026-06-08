const API_URL = 'http://localhost:3000/dicas';

const form = document.getElementById('formDica');
const listaDicas = document.getElementById('listaDicas');
const indexEdicao = document.getElementById('indexEdicao');
const alertContainer = document.getElementById('alertContainer');
const formTitulo = document.getElementById('formTitulo');
const btnSalvar = document.getElementById('btnSalvar');

// Alerta temporário
function showAlert(message, type = 'success')
{
  alertContainer.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fechar"></button>
    </div>`;
  setTimeout(() =>
  {
    const alertNode = alertContainer.querySelector('.alert');
    if (alertNode) bootstrap.Alert.getOrCreateInstance(alertNode).close();
  }, 4000);
}

// Renderizar as dicas na tela
async function renderDicas()
{
  const response = await fetch(API_URL);
  const dicas = await response.json();

  listaDicas.innerHTML = dicas.map((dica) => `
    <div class="col-md-6">
      <div class="card p-3 shadow">
        <h5 class="card-title">${dica.titulo}</h5>
        <p class="card-text">${dica.descricao}</p>
        <p class="card-text"><strong>Categoria:</strong> ${dica.categoria}</p>
        <button class="btn btn-sm btn-warning me-2" onclick="editarDica('${dica.id}')">Editar</button>
        <button class="btn btn-sm btn-danger" onclick="confirmarExclusao('${dica.id}')">Deletar</button>
      </div>
    </div>
  `).join('');
}

// Editar dica
async function editarDica(id)
{
  const res = await fetch(`${API_URL}/${id}`);
  const dica = await res.json();

  document.getElementById('titulo').value = dica.titulo;
  document.getElementById('descricao').value = dica.descricao;
  document.getElementById('categoria').value = dica.categoria;
  indexEdicao.value = dica.id;

  formTitulo.textContent = 'Editar Dica de Segurança';
  btnSalvar.textContent = 'Atualizar Dica';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Excluir dica
async function confirmarExclusao(id)
{
  if (confirm("Tem certeza que deseja excluir esta dica?"))
  {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    showAlert("Dica excluída com sucesso!", "warning");
    renderDicas();
  }
}

// Salvar ou atualizar dica
form.addEventListener('submit', async (e) =>
{
  e.preventDefault();

  const dica = {
    titulo: document.getElementById('titulo').value,
    descricao: document.getElementById('descricao').value,
    categoria: document.getElementById('categoria').value
  };

  const id = indexEdicao.value;

  if (!id)
  {
    // Criar nova dica
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dica)
    });
    showAlert("Dica cadastrada com sucesso!");
  }
  else
  {
    // Atualizar dica existente
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dica)
    });
    showAlert("Dica atualizada com sucesso!", "info");
    formTitulo.textContent = 'Cadastro de Dicas de Segurança';
    btnSalvar.textContent = 'Salvar Dica';
    indexEdicao.value = '';
  }

  form.reset();
  renderDicas();
});

window.onload = renderDicas;
