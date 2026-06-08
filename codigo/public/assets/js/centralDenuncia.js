const API_URL = 'http://localhost:3000/central_denuncias';

async function carregarCentralDenuncias()
{
  try
  {
    const response = await fetch(API_URL);
    const data = await response.json();

    // Título principal e introdução
    document.getElementById('titulo').textContent = data.titulo;
    document.getElementById('descricao').textContent = 
      'A Central de Denúncias é o canal oficial para você informar golpes, fraudes, invasões ou quaisquer atividades suspeitas que possam comprometer a sua segurança digital. ' +
      'Ao compartilhar essas informações, você contribui para a proteção coletiva, auxiliando na prevenção e no combate a crimes cibernéticos. ' +
      'Seu relato será tratado com confidencialidade e anônimato.';

    // Seção "Como denunciar"
    const tituloComoDenunciar = document.getElementById('comoDenunciarTitulo');
    tituloComoDenunciar.textContent = data.como_denunciar.titulo;
    tituloComoDenunciar.classList.add('fw-semibold', 'mb-3');

    const passosList = document.getElementById('passosDenuncia');
    passosList.innerHTML = '';
    data.como_denunciar.passos.forEach((passo, index) =>
    {
      const li = document.createElement('li');
      li.className = 'list-group-item';
      
      switch(index)
      {
        case 0:
          li.textContent = 'Identifique claramente o tipo de golpe ou problema enfrentado, reunindo todas as informações e evidências possíveis.';
          break;
        case 1:
          li.textContent = 'Preencha o formulário de denúncia com dados precisos, detalhando o ocorrido de maneira objetiva e clara.';
          break;
        case 2:
          li.textContent = 'Envie o relato através do canal disponível, garantindo que seus dados pessoais serão mantidos em sigilo.';
          break;
        case 3:
          li.textContent = 'Acompanhe o andamento da sua denúncia e, se possível, forneça informações adicionais que possam ajudar na investigação.';
          break;
        default:
          li.textContent = passo;
      }
      passosList.appendChild(li);
    });

    // Seção de Links úteis
    const linksList = document.getElementById('linksUteis');
    linksList.innerHTML = '';
    data.links_uteis.forEach(link =>
    {
      const li = document.createElement('li');
      li.className = 'list-group-item';

      const a = document.createElement('a');
      a.href = link.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = link.nome;

      li.appendChild(a);
      linksList.appendChild(li);
    });

    // Seção Relato anônimo
    const relatoTitulo = document.getElementById('relatoTitulo');
    relatoTitulo.textContent = data.relato_anonimo.titulo;
    relatoTitulo.classList.add('fw-semibold', 'mt-4', 'mb-2');

    document.getElementById('relatoDescricao').textContent = 
      'Utilize este espaço para compartilhar relatos de maneira totalmente anônima. ' +
      'Se você presenciou ou foi vítima de algum golpe ou atividade suspeita, sua contribuição é essencial para fortalecer a segurança da comunidade. ' +
      'Não é necessário fornecer seus dados pessoais para enviar um relato, garantindo sua privacidade.';

    const botao = document.getElementById('botaoRelato');
    botao.textContent = data.relato_anonimo.botao.texto;
    botao.classList.add('mt-2');
    botao.addEventListener('click', enviarRelatoAnonimo);
  }
  catch (error)
  {
    console.error('Erro ao carregar central de denúncias:', error);
    alert('Erro ao carregar dados. Verifique se o JSON Server está rodando.');
  }
}

function enviarRelatoAnonimo()
{
  const campo = document.getElementById('campoRelato');
  const texto = campo.value.trim();

  if (texto === '')
  {
    alert('Por favor, escreva seu relato antes de enviar.');
    return;
  }

  const lista = document.getElementById('listaRelatos');
  const li = document.createElement('li');
  li.classList.add('list-group-item');
  li.textContent = texto;
  lista.appendChild(li);

  campo.value = '';
  alert('Relato enviado com sucesso! (Simulado)');
}

window.onload = carregarCentralDenuncias;
