document.addEventListener('DOMContentLoaded', () =>
{
    if (sessionStorage.getItem('modoAdmin') !== 'true')
    {
        alert('Você não tem permissão para acessar esta página.');
        window.location.href = '../../index.html';
        return;
    }

    const formCadastro = document.getElementById('formCadastro');
    const mensagemDiv = document.getElementById('mensagem');
    const categoriaExistenteSelect = document.getElementById('categoria_existente');
    const listaFerramentas = document.getElementById('listaFerramentas');

    let editandoId = null;

    async function popularCategorias()
    {
        try
        {
            categoriaExistenteSelect.innerHTML = '<option value="">-- Selecione uma Categoria Existente --</option>';

            const response = await fetch('http://localhost:3000/ferramentas');
            const dados = await response.json();

            const categorias = [...new Set(dados.map(item => item.categoria))];

            categorias.forEach(cat =>
            {
                const option = document.createElement('option');
                option.value = cat;
                option.textContent = formatarTextoCategoria(cat);
                categoriaExistenteSelect.appendChild(option);
            });
        }
        catch (error)
        {
            console.error('Erro ao carregar categorias:', error);
        }
    }

    async function carregarFerramentas()
    {
        try
        {
            const response = await fetch('http://localhost:3000/ferramentas');
            const dados = await response.json();

            listaFerramentas.innerHTML = '';

            if (dados.length === 0)
            {
                listaFerramentas.innerHTML = '<p>Nenhuma ferramenta cadastrada.</p>';
                return;
            }

            dados.forEach(ferramenta =>
            {
                const item = document.createElement('div');
                item.className = 'd-flex justify-content-between align-items-center border p-2 mb-2 rounded';

                item.innerHTML = `
                    <div>
                        <strong>${ferramenta.nome}</strong> 
                        <span class="text-muted">(${formatarTextoCategoria(ferramenta.categoria)})</span>
                    </div>
                    <div>
                        <button class="btn btn-sm btn-warning me-2" onclick="editarFerramenta(${ferramenta.id})">Editar</button>
                        <button class="btn btn-sm btn-danger" onclick="excluirFerramenta(${ferramenta.id})">Excluir</button>
                    </div>
                `;

                listaFerramentas.appendChild(item);
            });
        }
        catch (error)
        {
            console.error('Erro ao carregar ferramentas:', error);
        }
    }

    formCadastro.addEventListener('submit', async (event) =>
    {
        event.preventDefault();
        mensagemDiv.innerHTML = '';

        const formData = new FormData(formCadastro);

        const ferramenta = {
            nome: formData.get('nome'),
            descricao: formData.get('descricao'),
            recomendacao: formData.get('recomendacao'),
            link: formData.get('link')
        };

        let categoria = '';

        if (formData.get('nova_categoria').trim())
        {
            categoria = formData.get('nova_categoria').trim().toLowerCase().replace(/\s+/g, '_');
        }
        else if (formData.get('categoria_existente'))
        {
            categoria = formData.get('categoria_existente');
        }
        else
        {
            mensagemDiv.innerHTML = '<div class="alert alert-danger">Por favor, selecione ou insira uma categoria.</div>';
            return;
        }

        ferramenta.categoria = categoria;

        try
        {
            let url = 'http://localhost:3000/ferramentas';
            let metodo = 'POST';

            if (editandoId)
            {
                url += `/${editandoId}`;
                metodo = 'PUT';
            }

            const response = await fetch(url, {
                method: metodo,
                headers:
                {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(ferramenta)
            });

            if (response.ok)
            {
                mensagemDiv.innerHTML = `<div class="alert alert-success">${editandoId ? 'Ferramenta atualizada' : 'Ferramenta cadastrada'} com sucesso!</div>`;
                formCadastro.reset();
                editandoId = null;
                await popularCategorias();
                await carregarFerramentas();
            }
            else
            {
                mensagemDiv.innerHTML = '<div class="alert alert-danger">Erro ao salvar a ferramenta.</div>';
            }
        }
        catch (error)
        {
            console.error('Erro ao enviar dados:', error);
            mensagemDiv.innerHTML = '<div class="alert alert-danger">Erro de conexão.</div>';
        }
    });

    window.editarFerramenta = async function (id)
    {
        try
        {
            const response = await fetch(`http://localhost:3000/ferramentas/${id}`);
            if (!response.ok)
            {
                throw new Error('Erro ao buscar ferramenta.');
            }

            const ferramenta = await response.json();

            document.getElementById('nome').value = ferramenta.nome;
            document.getElementById('descricao').value = ferramenta.descricao;
            document.getElementById('recomendacao').value = ferramenta.recomendacao;
            document.getElementById('link').value = ferramenta.link;

            categoriaExistenteSelect.value = ferramenta.categoria;
            document.getElementById('nova_categoria').value = '';

            editandoId = id;
            mensagemDiv.innerHTML = '<div class="alert alert-info">Editando ferramenta...</div>';
        }
        catch (error)
        {
            console.error('Erro ao carregar ferramenta para edição:', error);
        }
    };

    window.excluirFerramenta = async function (id)
    {
        if (!confirm('Tem certeza que deseja excluir esta ferramenta?'))
        {
            return;
        }

        try
        {
            const response = await fetch(`http://localhost:3000/ferramentas/${id}`, {
                method: 'DELETE'
            });

            if (response.ok)
            {
                mensagemDiv.innerHTML = '<div class="alert alert-success">Ferramenta excluída com sucesso.</div>';
                await carregarFerramentas();
                await popularCategorias();
            }
            else
            {
                mensagemDiv.innerHTML = '<div class="alert alert-danger">Erro ao excluir ferramenta.</div>';
            }
        }
        catch (error)
        {
            console.error('Erro ao excluir ferramenta:', error);
        }
    };

    function formatarTextoCategoria(texto)
    {
        return texto
            .toLowerCase()
            .replaceAll('_', ' ')
            .split(' ')
            .map(palavra =>
            {
                if (palavra.length === 0) return palavra;
                return palavra[0].toUpperCase() + palavra.slice(1);
            })
            .join(' ');
    }

    // Inicializa
    popularCategorias();
    carregarFerramentas();
});
