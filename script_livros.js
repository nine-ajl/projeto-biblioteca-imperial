document.addEventListener('DOMContentLoaded', listarLivros);

function adicionarLivro() {
    const titulo = document.getElementById('titulo').value;
    const autor = document.getElementById('autor').value;
    const capaInput = document.getElementById('capa').value;
    
    const capa = capaInput || 'https://cdn-icons-png.flaticon.com/512/3330/3330314.png';

    if (!titulo || !autor) return alert("Título e Autor são obrigatórios.");

    const livros = getDados(DB_LIVROS);
    livros.push({
        id: gerarId(),
        titulo, autor, capa,
        disponivel: true
    });

    setDados(DB_LIVROS, livros);
    location.reload();
}

function listarLivros() {
    const tbody = document.querySelector('#tabela-livros tbody');
    const livros = getDados(DB_LIVROS);

    livros.forEach((l, index) => {
        const status = l.disponivel ? "Disponível" : "Emprestado";
        const cor = l.disponivel ? "green" : "red";
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="display:flex; align-items:center;">
                <img src="${l.capa}" class="capa-miniatura">
                <strong>${l.titulo}</strong>
            </td>
            <td>${l.autor}</td>
            <td style="color:${cor}; font-weight:bold;">${status}</td>
            <td><button class="btn-pequeno" onclick="removerLivro(${index})">Descartar</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function removerLivro(index) {
    const livros = getDados(DB_LIVROS);
    if(!livros[index].disponivel) return alert("Obra emprestada não pode ser descartada.");
    
    if(confirm("Descartar obra?")) {
        livros.splice(index, 1);
        setDados(DB_LIVROS, livros);
        listarLivros();
    }
}