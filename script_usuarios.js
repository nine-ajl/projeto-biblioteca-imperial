document.addEventListener('DOMContentLoaded', listarUsuarios);

function adicionarUsuario() {
    const nome = document.getElementById('nome').value;
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;

    if (!nome || !username || !email) return alert("Preencha todos os dados do leitor.");

    const usuarios = getDados(DB_USUARIOS);
    usuarios.push({ id: gerarId(), nome, username, email });
    setDados(DB_USUARIOS, usuarios);
    
    location.reload();
}

function listarUsuarios() {
    const tbody = document.querySelector('#tabela-usuarios tbody');
    const usuarios = getDados(DB_USUARIOS);

    usuarios.forEach((u, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="font-size:0.8em">${u.id}</td>
            <td><strong>${u.username}</strong></td>
            <td>${u.nome}</td>
            <td><button class="btn-pequeno" onclick="removerUsuario(${index})">Banir</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function removerUsuario(index) {
    if(confirm("Remover leitor?")) {
        const usuarios = getDados(DB_USUARIOS);
        usuarios.splice(index, 1);
        setDados(DB_USUARIOS, usuarios);
        listarUsuarios();
    }
}