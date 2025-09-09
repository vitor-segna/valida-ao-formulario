function validar() {
    const cpfRegex = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;
    const nomeRegex = /^[a-zA-z\s]+$/;


    const cpf = document.getElementById("cpf").value;
    const nome = document.getElementById("nome").value;

    if (!cpfRegex.test(cpf)) {
        alert("CPF inválido. Use apenas números.");
        return false;
    }
    if (!nomeRegex.test(nome)) {
        alert("Nome inválido.Insira um nome válido.");
        return false;
    }
    return true;
} 