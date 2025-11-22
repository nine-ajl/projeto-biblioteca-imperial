const DB_USUARIOS = 'biblio_usuarios_v3';
const DB_LIVROS = 'biblio_livros_v3';
const DB_EMPRESTIMOS = 'biblio_emprestimos_v3';

function getDados(chave) {
    return JSON.parse(localStorage.getItem(chave)) || [];
}

function setDados(chave, dados) {
    localStorage.setItem(chave, JSON.stringify(dados));
}

function gerarId() {
    const p1 = Math.random().toString(36).substr(2, 4).toUpperCase();
    const p2 = Math.random().toString(36).substr(2, 4).toUpperCase();
    return `${p1}-${p2}`;
}