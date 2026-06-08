document.addEventListener('DOMContentLoaded', () => {
  fetch('db.json')
    .then(response => response.json())
    .then(data => {
      console.log('Dados carregados do db.json:', data);
      const categoria = 'navegadores';
      const listaFerramentasElement = document.getElementById('lista-ferramentas');

      if (data && data[categoria] && listaFerramentasElement) {
        data[categoria].forEach(ferramenta => {
          const divFerramenta = document.createElement('div');
          divFerramenta.classList.add('ferramenta-item');

          const nomeH3 = document.createElement('h3');
          nomeH3.textContent = ferramenta.nome;

          const descricaoP = document.createElement('p');
          descricaoP.textContent = ferramenta.descricao;

          const recomendacaoP = document.createElement('p');
          recomendacaoP.textContent = `Recomendação: ${ferramenta.recomendacao}`;

          const linkA = document.createElement('a');
          linkA.href = ferramenta.link;
          linkA.textContent = 'Saiba mais';
          linkA.target = '_blank'; 

          divFerramenta.appendChild(nomeH3);
          divFerramenta.appendChild(descricaoP);
          divFerramenta.appendChild(recomendacaoP);
          divFerramenta.appendChild(linkA);

          listaFerramentasElement.appendChild(divFerramenta);
        });
      } else if (!listaFerramentasElement) {
        console.error('Elemento com ID "lista-ferramentas" não encontrado no HTML.');
      } else {
        console.error(`Dados para a categoria "${categoria}" não encontrados no db.json.`);
      }
    })
    .catch(error => {
      console.error('Erro ao carregar o db.json:', error);
    });
});
const fetchData = async () => {
  try {
    const {resumo_geral:resumo, tipos_ataques:tipos, incidentes_recentes:incidentes} = await (await fetch('./db.json')).json();
    /*Tirei essa parte do codigo porque estava usando portas locais para executar o db.json e deste jeito não iria funcionar
    na maquina de outras pessoas.*/
    /*const [resumo, tipos, incidentes] = await Promise.all([
      fetch('http://localhost:3000/resumo_geral').then(res => res.json()),
      fetch('http://localhost:3000/tipos_ataques').then(res => res.json()),
      fetch('http://localhost:3000/incidentes_recentes').then(res => res.json())
    ]);*/

    document.getElementById('totalAtaques').textContent = resumo.total_ataques;
    document.getElementById('alertasCriticos').textContent = resumo.alertas_criticos;
    document.getElementById('ultimaAtualizacao').textContent = new Date(resumo.ultima_atualizacao).toLocaleString('pt-BR');

    const tabela = document.getElementById('tabelaIncidentes');
    incidentes.forEach(incidente => {
      const row = `
        <tr>
          <td>${incidente.data}</td>
          <td>${incidente.tipo}</td>
          <td>${incidente.status}</td>
        </tr>
      `;
      tabela.innerHTML += row;
    });

    const ctx = document.getElementById('graficoAtaques').getContext('2d');
    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: tipos.map(t => t.tipo),
        datasets: [{
          data: tipos.map(t => t.quantidade),
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#8BC34A', '#FF9800']
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });

  } catch (error) {
    console.error('Erro ao carregar os dados:', error);
  }
};

fetchData();
  
