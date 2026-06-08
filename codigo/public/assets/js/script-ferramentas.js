document.addEventListener('DOMContentLoaded', () =>
{
    function getCategoriaDaUrl()
    {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('categoria');
    }

    function formatarTexto(texto)
    {
        return texto.replaceAll('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
    }

    // Mapeia o parâmetro URL para o valor de categoria no JSON
    const mapaCategorias = {
        navegadores: 'Navegador',
        emails_seguros: 'Email Seguro',
        gerenciadores_de_senhas: 'Gerenciador de Senhas',
        extensoes_de_privacidade: 'Extensão de Privacidade',
        vpns: 'VPN',
        autenticadores_2fa: 'Autenticador 2FA'
    };

    const categoriaUrl = getCategoriaDaUrl();
    const categoriaJson = mapaCategorias[categoriaUrl];
    const listaFerramentasElement = document.getElementById('lista-ferramentas');
    const paginaTituloElement = document.getElementById('pagina-titulo');

    async function carregarFerramentasPorCategoria(categoria)
    {
        if (!listaFerramentasElement)
        {
            console.error('Elemento com ID "lista-ferramentas" não encontrado no HTML.');
            return;
        }

        try
        {
            const response = await fetch('http://localhost:3000/ferramentas');
            if (!response.ok)
                throw new Error(`Erro HTTP ${response.status}`);

            const ferramentas = await response.json();

            const filtradas = ferramentas.filter(f => f.categoria === categoria);

            listaFerramentasElement.innerHTML = '';

            if (filtradas.length === 0)
            {
                listaFerramentasElement.innerHTML = `<p>Nenhuma ferramenta encontrada para a categoria "${formatarTexto(categoriaUrl)}".</p>`;
                return;
            }

            const container = document.createElement('div');
            container.classList.add('ferramentas-grid');

            filtradas.forEach(f => {
                const div = document.createElement('div');
                div.classList.add('ferramenta-detalhada');
                div.innerHTML = `
                    <h2>${f.nome}</h2>
                    <p>${f.descricao}</p>
                    <h3>Por que recomendamos:</h3>
                    <p>${f.recomendacao}</p>
                    <a href="${f.link}" target="_blank" class="btn btn-primary">Visitar Site</a>
                `;
                container.appendChild(div);
            });

            listaFerramentasElement.appendChild(container);
        }
        catch (error)
        {
            console.error('Erro ao carregar ferramentas:', error);
            listaFerramentasElement.innerHTML = '<p>Erro ao carregar os dados. Por favor, tente novamente mais tarde.</p>';
        }
    }

    if (categoriaJson)
    {
        const tituloFormatado = formatarTexto(categoriaUrl) + ' Recomendados';
        if (paginaTituloElement)
        {
            paginaTituloElement.textContent = tituloFormatado;
            document.title = tituloFormatado;
        }
        carregarFerramentasPorCategoria(categoriaJson);
    }
    else
    {
        console.error(`Categoria "${categoriaUrl}" não encontrada no mapa de categorias.`);
        if (listaFerramentasElement)
            listaFerramentasElement.innerHTML = `<p>Categoria inválida ou não especificada na URL.</p>`;
    }
});
