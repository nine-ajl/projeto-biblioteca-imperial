let sacola = [];

document.addEventListener('DOMContentLoaded', () => {
    carregarUsuarios();
    listarLivrosDisponiveis();
    listarEmprestimosAtivos();
});

function carregarUsuarios() {
    const sel = document.getElementById('select-usuario');
    const usuarios = getDados(DB_USUARIOS);
    sel.innerHTML = '<option value="">-- Selecione o Cavalheiro/Dama --</option>';
    usuarios.forEach(u => {
        sel.innerHTML += `<option value="${u.id}">${u.username} (${u.nome})</option>`;
    });
}

function listarLivrosDisponiveis() {
    const container = document.getElementById('grade-livros');
    container.innerHTML = '';
    
    const livros = getDados(DB_LIVROS);
    let temLivros = false;

    livros.forEach(l => {
        const jaNaSacola = sacola.find(item => item.id === l.id);
        
        if (l.disponivel && !jaNaSacola) {
            temLivros = true;

            const card = document.createElement('div');
            card.className = 'card-livro';

            card.innerHTML = `
                <img src="${l.capa}" class="capa-vitrine" alt="Capa do livro">
                <div class="titulo-livro-card">${l.titulo}</div>
                <div class="autor-livro-card">${l.autor}</div>
                <button class="btn-adicionar-card" onclick="adicionarNaSacola('${l.id}', '${l.titulo}')">
                    Adicionar à Sacola ✚
                </button>
            `;
            
            container.appendChild(card);
        }
    });

    if (!temLivros) {
        container.innerHTML = `
            <p style="grid-column: 1/-1; text-align: center; color: #888; font-style: italic;">
                Não há obras disponíveis ou todas já foram adicionadas à sacola.
            </p>
        `;
    }
}

function adicionarNaSacola(id, titulo) {
    sacola.push({ id, titulo });
    atualizarVisualSacola();
    listarLivrosDisponiveis();
}

function atualizarVisualSacola() {
    const lista = document.getElementById('lista-sacola');
    lista.innerHTML = '';

    if(sacola.length === 0) {
        lista.innerHTML = '<li style="color:#888">A sacola está vazia...</li>';
        return;
    }

    sacola.forEach((item, index) => {
        lista.innerHTML += `
            <li>
                <strong>${item.titulo}</strong> 
                <button onclick="removerDaSacola(${index})" 
                style="cursor:pointer; color:red; border:none; background:none; font-size:0.8em;">
                (Remover)
                </button>
            </li>
        `;
    });
}

function removerDaSacola(index) {
    sacola.splice(index, 1);
    atualizarVisualSacola();
    listarLivrosDisponiveis();
}

function confirmarEmprestimoEmMassa() {
    const idUsuario = document.getElementById('select-usuario').value;
    if(!idUsuario) return alert("Por favor, selecione o Leitor que levará os livros.");
    if(sacola.length === 0) return alert("A sacola está vazia.");

    const livros = getDados(DB_LIVROS);
    const emprestimos = getDados(DB_EMPRESTIMOS);
    const usuarios = getDados(DB_USUARIOS);
    const usuario = usuarios.find(u => u.id === idUsuario);

    sacola.forEach(item => {
        const indexLivro = livros.findIndex(l => l.id === item.id);
        if(indexLivro !== -1) {
            livros[indexLivro].disponivel = false;

            emprestimos.push({
                id: gerarId(),
                usuarioNome: usuario.username,
                livroTitulo: item.titulo,
                livroIdOriginal: item.id,
                data: new Date().toLocaleDateString('pt-BR'),
                ativo: true
            });
        }
    });

    setDados(DB_LIVROS, livros);
    setDados(DB_EMPRESTIMOS, emprestimos);

    alert(`Sucesso! ${sacola.length} livro(s) emprestado(s) para ${usuario.nome}.`);
    sacola = [];
    location.reload();
}

function listarEmprestimosAtivos() {
    const tbody = document.querySelector('#tabela-ativos tbody');
    const emprestimos = getDados(DB_EMPRESTIMOS);

    emprestimos.filter(e => e.ativo).forEach(e => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${e.usuarioNome}</td>
            <td>${e.livroTitulo}</td>
            <td>${e.data}</td>
            <td><button class="btn-pequeno" onclick="devolver('${e.id}')">Devolver Obra</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function devolver(idEmprestimo) {
    const emprestimos = getDados(DB_EMPRESTIMOS);
    const livros = getDados(DB_LIVROS);

    const emp = emprestimos.find(e => e.id === idEmprestimo);
    if(emp) {
        emp.ativo = false;
        
        const livro = livros.find(l => l.id === emp.livroIdOriginal);
        if(livro) livro.disponivel = true;

        setDados(DB_EMPRESTIMOS, emprestimos);
        setDados(DB_LIVROS, livros);
        location.reload();
    }
}