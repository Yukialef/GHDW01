function salvarUsuario() {
    let nome = document.getElementById("username").value;
    //pegando o valor do input com id "username" e armazenando na variável nome
    localStorage.setItem("nomeUsuario", nome);
}
// restaurando o valor do input com id "username" no localStorage com a chave "nomeUsuario"
let nome = localStorage.getItem("nomeUsuario");
document.getElementById("mensagem").textContent = "Bem-vindo de volta, " + nome + "!";