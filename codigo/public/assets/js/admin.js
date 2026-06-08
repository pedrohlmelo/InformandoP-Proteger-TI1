// ====== VERIFICA SE O USUÁRIO ESTÁ EM MODO ADMIN E GERENCIA OS LINKS ======
document.addEventListener('DOMContentLoaded', () =>
{
    const dropdownMenu = document.querySelector('.dropdown-menu');

    if (dropdownMenu)
    {
        if (sessionStorage.getItem('modoAdmin') === 'true')
        {
            adicionarLinksAdmin(dropdownMenu);
        }
        else
        {
            removerLinksAdmin(dropdownMenu);
        }
    }
});

// ====== FUNÇÃO PARA ADICIONAR LINKS DE ADMIN ======
function adicionarLinksAdmin(menu)
{
    const links = menu.querySelectorAll('a.dropdown-item');

    links.forEach(link =>
    {
        const href = link.getAttribute('href');
        const liPai = link.parentElement; // o <li> que contém o link

        // Dicas
        if (href && href.includes('/dicas/exibDicas.html') && !document.getElementById('linkCadastroDicas'))
        {
            const li = document.createElement('li');
            li.id = 'linkCadastroDicas';
            li.innerHTML = `
                <a class="dropdown-item text-danger fw-bold" href="/modulos/dicas/dicas.html">
                    Cadastro de Dicas (Admin)
                </a>`;
            // insere após o liPai
            liPai.parentNode.insertBefore(li, liPai.nextSibling);
        }

        // Ferramentas
        if (href && href.includes('/ferramentas/ferramentas.html') && !document.getElementById('linkCadastroFerramentas'))
        {
            const li = document.createElement('li');
            li.id = 'linkCadastroFerramentas';
            li.innerHTML = `
                <a class="dropdown-item text-danger fw-bold" href="/modulos/ferramentas/CDF.html">
                    Cadastro de Ferramentas (Admin)
                </a>`;
            // insere após o liPai
            liPai.parentNode.insertBefore(li, liPai.nextSibling);
        }
    });
}


// ====== FUNÇÃO PARA REMOVER LINKS DE ADMIN ======
function removerLinksAdmin(menu)
{
    const linkDicas = document.getElementById('linkCadastroDicas');
    const linkFerramentas = document.getElementById('linkCadastroFerramentas');

    if (linkDicas) menu.removeChild(linkDicas);
    if (linkFerramentas) menu.removeChild(linkFerramentas);
}
