const API_URL = 'http://localhost:3000';

async function carregarDados()
{
  try
  {
    const [resumo, tipos, incidentes, denuncias] = await Promise.all([
      fetch(`${API_URL}/resumo_geral`).then(res => res.json()),
      fetch(`${API_URL}/tipos_ataques`).then(res => res.json()),
      fetch(`${API_URL}/incidentes_recentes`).then(res => res.json()),
      fetch(`${API_URL}/central_denuncias`).then(res => res.json())
    ]);

    preencherResumo(resumo);
    preencherTabela(incidentes);
    preencherGrafico(tipos);
    preencherCentralDenuncias(denuncias);
  }
  catch (error)
  {
    console.error('Erro ao carregar dados:', error);
    alert('Erro ao carregar dados. Verifique se o JSON Server está rodando.');
  }
}

// 🔸 Preenche o resumo geral
function preencherResumo(resumo)
{
  document.getElementById('totalAtaques').textContent = resumo.total_ataques;
  document.getElementById('alertasCriticos').textContent = resumo.alertas_criticos;
  document.getElementById('ultimaAtualizacao').textContent = new Date(resumo.ultima_atualizacao).toLocaleString('pt-BR');
}

// 🔸 Preenche a tabela de incidentes
function preencherTabela(incidentes)
{
  const tabela = document.getElementById('tabelaIncidentes');
  tabela.innerHTML = '';

  incidentes.forEach(item =>
  {
    tabela.innerHTML += `
      <tr>
        <td>${item.data}</td>
        <td>${item.tipo}</td>
        <td>${item.status}</td>
      </tr>
    `;
  });
}

// 🔸 Gera o gráfico de tipos de ataques
function preencherGrafico(tipos)
{
  const ctx = document.getElementById('graficoAtaques').getContext('2d');

  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: tipos.map(t => t.tipo),
      datasets: [{
        data: tipos.map(t => t.quantidade),
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4CAF50', '#FF9800']
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });
}

// 🔸 Preenche a Central de Denúncias
function preencherCentralDenuncias(denuncias)
{
  const container = document.getElementById('centralDenuncias');
  if (!container) return;

  container.innerHTML = `
    <h3>${denuncias.titulo}</h3>
    <p>${denuncias.descricao}</p>

    <h5>${denuncias.como_denunciar.titulo}</h5>
    <ol>
      ${denuncias.como_denunciar.passos.map(passo => `<li>${passo}</li>`).join('')}
    </ol>

    <h5>Links Úteis</h5>
    <ul>
      ${denuncias.links_uteis.map(link => `<li><a href="${link.url}" target="_blank">${link.nome}</a></li>`).join('')}
    </ul>

    <h5>${denuncias.relato_anonimo.titulo}</h5>
    <p>${denuncias.relato_anonimo.descricao}</p>

    <div class="mb-3">
      <textarea id="textoRelato" class="form-control" rows="4" placeholder="Descreva aqui seu relato anônimo"></textarea>
    </div>
    <button class="btn btn-primary" onclick="enviarRelatoAnonimo()">
      ${denuncias.relato_anonimo.botao.texto}
    </button>
  `;
}

// 🔸 Simula envio de relato anônimo (pode ser expandido futuramente)
function enviarRelatoAnonimo()
{
  const texto = document.getElementById('textoRelato').value.trim();

  if (texto === '')
  {
    alert('Por favor, escreva seu relato antes de enviar.');
    return;
  }

  alert('Relato enviado com sucesso! (Simulado)');
  document.getElementById('textoRelato').value = '';
}

document.addEventListener('DOMContentLoaded', carregarDados);
